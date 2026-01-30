import expres from "express";
const app = expres();

app.get("/", (req, res) => {
  res.json({ message: "Your server & route work properly" });
});

app.listen(5000, () => {
  console.log(`${"server is running at port 5000"}`);
});
