const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const postController = require('../controllers/postController');

router.post('/', auth, postController.createPost);
router.get('/', postController.getPosts);
router.get('/:id', postController.getPost);
router.put('/:id', auth, postController.updatePost);
router.delete('/:id', auth, postController.deletePost);
router.post('/:id/comment', auth, postController.addComment);
router.delete('/:postId/comment/:commentId', auth, postController.deleteComment);
router.post('/:id/like', auth, postController.toggleLike);

module.exports = router;
