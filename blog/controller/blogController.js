import TryCatch from "../utils/TryCatch.js";

export const fetchAllBlogs = TryCatch(async (req, res) => {
  const { searchQuery, category } = req.query;

  let whereClause = "WHERE 1=1";
  let values = [];

  // ✅ Search logic
  if (searchQuery) {
    whereClause += " AND (title LIKE ? OR description LIKE ?)";
    values.push(`%${searchQuery}%`, `%${searchQuery}%`);
  }

  // ✅ Category logic
  if (category) {
    whereClause += " AND category = ?";
    values.push(category);
  }

  // ✅ Final query
  const query = `
    SELECT *
    FROM blogs
    ${whereClause}
    ORDER BY created_at DESC
  `;

  const [blogs] = await pool.execute(query, values);

  res.status(200).json({
    count: blogs.length,
    blogs
  });
});

export const fetchSingleBlog = TryCatch(async(req,res)=>{
    const blogId = req.parqams.id;

    if(blogId.length === 0){
        return res.status(400).json({
            message:"Bloh not found"
        });
    }

    let whereClause = "Where 1=1";
    let values = [];

    if(blogId){
        whereClause += ' AND id = ?';
        values.push(blogId);
    }

    const query = `Select * from blog ${whereClause}`;

    const [blog] = await pool.execute(query,values);

    return res.status(200).json({
        blog:blog[0]
    });
});
