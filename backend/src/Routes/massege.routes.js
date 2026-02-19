import express from "express";


const router = express.Router();
router.get('/send', (req, res) => {
    res.send( 'send route is working!');
});
router.get('/receive', (req, res) => {
    res.send( 'receive route is working!');
}); 

export default router;