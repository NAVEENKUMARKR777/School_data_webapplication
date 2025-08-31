import nextConnect from "next-connect";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import pool from "@/lib/db";

export const config = {
  api: { bodyParser: false },
};

const handler = nextConnect();

const saveFile = async (file) => {
  const data = fs.readFileSync(file.filepath);
  const dir = path.join(process.cwd(), "public", "schoolImages");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const filename = Date.now() + "_" + file.originalFilename.replace(/\s+/g, "_");
  const filepath = path.join(dir, filename);
  fs.writeFileSync(filepath, data);
  fs.unlinkSync(file.filepath);
  return "/schoolImages/" + filename;
};

handler.post(async (req, res) => {
  const form = new formidable.IncomingForm({ keepExtensions: true });
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: "Form error" });
    try {
      const imagePath = files.image ? await saveFile(files.image) : "";
      const { name, address, city, state, contact, email_id } = fields;
      const [result] = await pool.query(
        "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?,?,?,?,?,?,?)",
        [name, address, city, state, contact, imagePath, email_id]
      );
      res.status(201).json({ id: result.insertId });
    } catch (e) {
      res.status(500).json({ error: "DB insert error" });
    }
  });
});

handler.get(async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, name, address, city, image FROM schools ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (e) {
    res.status(500).json({ error: "DB fetch error" });
  }
});

export default handler;
