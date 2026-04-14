const { test, describe } = require('node:test')
const assert = require('node:assert')

const listHelper = require('../utils/list_helper')

const listWithOneBlog = [
  {
    _id: '1',
    title: 'Test Blog',
    author: 'Anet',
    url: 'http://example.com',
    likes: 5,
    __v: 0
  }
]

const listWithManyBlogs = [
  {
    _id: '1',
    title: 'Blog 1',
    author: 'Author A',
    url: 'url1',
    likes: 5
  },
  {
    _id: '2',
    title: 'Blog 2',
    author: 'Author B',
    url: 'url2',
    likes: 10
  },
  {
    _id: '3',
    title: 'Blog 3',
    author: 'Author A',
    url: 'url3',
    likes: 7
  }
]

/* ================== 4.3 ================== */
test('dummy returns one', () => {
  const blogs = []
  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

/* ================== 4.4 ================== */
describe('total likes', () => {
  test('of empty list is zero', () => {
    assert.strictEqual(listHelper.totalLikes([]), 0)
  })

  test('of one blog equals its likes', () => {
    assert.strictEqual(listHelper.totalLikes(listWithOneBlog), 5)
  })

  test('of multiple blogs is calculated correctly', () => {
    assert.strictEqual(listHelper.totalLikes(listWithManyBlogs), 22)
  })
})

/* ================== 4.5 ================== */
describe('favorite blog', () => {
  test('returns blog with most likes', () => {
    const result = listHelper.favoriteBlog(listWithManyBlogs)

    assert.deepStrictEqual(result, {
      _id: '2',
      title: 'Blog 2',
      author: 'Author B',
      url: 'url2',
      likes: 10
    })
  })
})

/* ================== 4.6 ================== */
describe('most blogs', () => {
  test('author with highest number of blogs', () => {
    const result = listHelper.mostBlogs(listWithManyBlogs)

    assert.deepStrictEqual(result, {
      author: 'Author A',
      blogs: 2
    })
  })
})

/* ================== 4.7 ================== */
describe('most likes', () => {
  test('author with highest total likes', () => {
    const result = listHelper.mostLikes(listWithManyBlogs)

    assert.deepStrictEqual(result, {
      author: 'Author B',
      likes: 10
    })
  })
})