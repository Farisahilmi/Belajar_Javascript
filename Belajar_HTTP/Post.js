import http from "http";

const port = 3000;

const server = http.createServer((req, res) => {

  if (req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      const response = {
        status: "success",
        data: {
          name: data.name,
          age: data.age
        }
      };

      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(response));
    });

  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }

});

server.listen(port, () => {
  console.log(`server running http://localhost:${port}`);
});
