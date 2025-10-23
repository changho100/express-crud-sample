
const express = require('express');
const router = express.Router();
const db = require('../lib/filedb');

// 사용자 목록 조회
router.get('/', (req, res) => {
  const users = db.getAll();
  res.json(users);
});

// 사용자 생성
router.post('/', (req, res) => {
  const newUser = db.create(req.body);
  res.status(201).json(newUser);
});

// 사용자 수정
router.put('/:id', (req, res) => {
  const updatedUser = db.update(parseInt(req.params.id), req.body);
  if (!updatedUser) return res.status(404).json({ error: 'User not found' });
  res.json(updatedUser);
});

// 사용자 삭제
router.delete('/:id', (req, res) => {
  const success = db.remove(parseInt(req.params.id));
  if (!success) return res.status(404).json({ error: 'User not found' });
  res.status(204).send();
});

module.exports = router;
