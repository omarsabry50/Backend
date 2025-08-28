// api/index.js

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json({ message: "Hello from Vercel API!" });
  } else if (req.method === "POST") {
    const body = req.body;
    res.status(200).json({ message: "Data received successfully", data: body });
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
