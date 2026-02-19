import express from 'express';


const router = express.Router();
router.get('/signup', (req, res) => {
    res.send( 'signup route is working!');
});
router.get('/signout', (req, res) => {
    res.send( 'signout route is working!');
});
router.get('/login', (req, res) => {
    res.send( 'login route is working!');
});
router.get('/logout', (req, res) => {
    res.send( 'logout route is working!');
});



export default router;