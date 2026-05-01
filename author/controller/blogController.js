import TryCatch from "../Utils/TryCatch.js";
import getDataUri from "../Utils/dataUri.js";
import cloudinary from 'cloudinary';

export const createBlog = TryCatch(async(req,res)=>{
    const {title,description,blogcontent,category} = req.body;
    const file = req.file;

    if(!file){
        return res.status(400).json({message:"No file to upload"});
    }

    const fileBuffer = getDataUri(file);

    if(!fileBuffer || fileBuffer.content){
        return res.status(400).json({message:"Failed to generate buffer"});
    }

     const uploadResult = await cloudinary.uploader.upload(fileBuffer.content, {
          folder: "blogs",
    });

    const sqlQuery = `
    INSERT INTO blogs
    (title, description, image, blogcontent, category, author)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  
  const [result] = await pool.execute(sqlQuery, [
    title,
    description,
    uploadResult.secure_url,
    blogcontent,
    category,
    req.userId   // ✅ correct author value
  ]);

  
 // Get newly created blog
  const [blogs] = await pool.execute(
    "SELECT * FROM blogs WHERE id = ?",
    [result.insertId]
  );

  return res.status(201).json({
    message: "Blog created successfully",
    blog: blogs[0]
  });


});

// Update Blog
export const updateBlog = TryCatch(async (req, res) => {
  const blogId = req.params.id;
  const { title, description, blogcontent, category } = req.body;
  const file = req.file;

  // 1️⃣ Check if blog exists & belongs to user
  const [blogs] = await pool.execute(
    "SELECT * FROM blogs WHERE id = ? AND author = ?",
    [blogId, req.userId]
  );

  if (blogs.length === 0) {
    return res.status(404).json({ message: "Blog not found or unauthorized" });
  }

  let imageUrl = blogs[0].image;

  // 2️⃣ If new image uploaded → upload to Cloudinary
  if (file) {
    const fileUri = getDataUri(file);

    if (!fileUri || !fileUri.content) {
      return res.status(400).json({ message: "Invalid image file" });
    }

    const uploadResult = await cloudinary.uploader.upload(
      fileUri.content,
      { folder: "blogs" }
    );

    imageUrl = uploadResult.secure_url;
  }

  // 3️⃣ Update blog
  const updateQuery = `
    UPDATE blogs 
    SET title = ?, description = ?, image = ?, blogcontent = ?, category = ?
    WHERE id = ? AND author = ?
  `;

  await pool.execute(updateQuery, [
    title,
    description,
    imageUrl,
    blogcontent,
    category,
    blogId,
    req.userId
  ]);

  res.status(200).json({ message: "Blog updated successfully" });
});

// Delete Blog
export const deleteBlog = TryCatch(async (req, res) => {
  const blogId = req.params.id;

  // 1️⃣ Check blog exists & belongs to logged-in user
  const [blogs] = await pool.execute(
    "SELECT id, image FROM blogs WHERE id = ? AND author = ?",
    [blogId, req.userId]
  );

  if (blogs.length === 0) {
    return res.status(404).json({
      message: "Blog not found or you are not authorized to delete it"
    });
  }

  const blog = blogs[0];

  // 2️⃣ Delete image from Cloudinary (IMPORTANT)
  if (blog.image) {
    // Example image URL:
    // https://res.cloudinary.com/demo/image/upload/v1234567890/blogs/abc123.jpg
    const publicId = blog.image
      .split("/")
      .slice(-2)
      .join("/")
      .split(".")[0]; 
    // → blogs/abc123

    await cloudinary.uploader.destroy(publicId);
  }

  // 3️⃣ Delete comments related to this blog
  await pool.execute(
    "DELETE FROM comments WHERE blogid = ?",
    [blogId]
  );

  // 4️⃣ Delete savedblogs related to this blog
  await pool.execute(
    "DELETE FROM savedblogs WHERE blogid = ?",
    [blogId]
  );

  // 5️⃣ Delete the blog itself
  await pool.execute(
    "DELETE FROM blogs WHERE id = ? AND author = ?",
    [blogId, req.userId]
  );

  res.status(200).json({
    message: "Blog, image, comments, and saved blogs deleted successfully"
  });
});