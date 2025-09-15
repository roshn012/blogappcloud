const express = require('express');
const router = express.Router();
const datamodels = require('../Models/blogData');
const jwt=require('jsonwebtoken')

router.use(express.json());
router.use(express.urlencoded({ extended: true }));


//Adding middleware
function verifyToken(req,res,next){
    let token=req.headers.token;
    try{
        if(!token) throw 'Unauthorized Access'
        let payload=jwt.verify(token,"secret")
        if(!payload) throw 'Unauthorized Access'
        next()
    } catch(error){
        res.json({message:error})
    }
}

// Get all blogs
router.get('/', async (req, res) => {
    try {
        const data = await datamodels.find();
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to fetch data");
    }
});

// Add a new blog
router.post("/add",verifyToken, async (req, res) => {
    try {
        const post = req.body;
        const data = new datamodels(post);
        await data.save();
        res.status(200).send({ message: "Blog added", blog: data });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to add blog");
    }
});

// Delete a blog
router.delete("/delete/:id",verifyToken, async (req, res) => {
    try {
        const id = req.params.id;
        await datamodels.findByIdAndDelete(id);
        res.status(200).send({ message: "Blog removed" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to delete blog");
    }
});
// Update a blog
router.put("/update/:id",verifyToken, async (req, res) => {
    try {
        const id = req.params.id;
        const updatedPost = await datamodels.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedPost) {
            return res.status(404).send({ message: "Blog not found" });
        }

        res.status(200).send({ message: "Blog updated", data: updatedPost });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to update the blog");
    }
});

module.exports = router;
