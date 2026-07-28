const express = require("express");
const axios = require("axios");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;


app.use(cors()); 

const baseurl = `https://www.karenboyerartadvisory.com`

app.get("/", (req, res) => {
    res.send("server is horny");
});

app.get("/api/data", async (req, res) => {
    
    try {

        let nextUrl =
            baseurl + "/field-notes-manual?format=json-pretty";

        const blogs = [];

        while (nextUrl) {

            const { data } = await axios.get(nextUrl);
            blogs.push(...data.items);

            if (data.pagination?.nextPage) {

                nextUrl =
                    baseurl +
                    data.pagination.nextPageUrl +
                    "&format=json-pretty";

            } else {
                nextUrl = null;
            }


        }

        res.json({
            success: true,
            total: blogs.length,
            blogs: blogs
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
})


app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});


