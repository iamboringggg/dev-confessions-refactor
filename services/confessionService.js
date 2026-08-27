const confessions = []

let confessionIdCounter = 0

const allowedCategories = [
  'bug',
  'deadline',
  'imposter',
  'vibe-code'
]

function createConfession(requestBody) {
  if (!requestBody) {
    return {
      status: 400,
      type: 'json',
      body: { msg: 'bad' }
    }
  }

  if (!requestBody.text) {
    return {
      status: 400,
      type: 'json',
      body: { msg: 'need text' }
    }
  }

  if (requestBody.text.length >= 500) {
    return {
      status: 400,
      type: 'json',
      body: {
        error: 'text too big, must be less than 500 characters long buddy'
      }
    }
  }

  if (requestBody.text.length <= 0) {
    return {
      status: 400,
      type: 'send',
      body: 'too short'
    }
  }

  if (!allowedCategories.includes(requestBody.category)) {
    return {
      status: 400,
      type: 'send',
      body: 'category not in stuff'
    }
  }

  const newConfession = {
    id: ++confessionIdCounter,
    text: requestBody.text,
    category: requestBody.category,
    created_at: new Date()
  }

  confessions.push(newConfession)

  console.log('added one info ' + newConfession.id)

  return {
    status: 201,
    type: 'json',
    body: newConfession
  }
}

function getAllConfessions() {
  const sortedConfessions = confessions.sort(
    (firstConfession, secondConfession) =>
      secondConfession.created_at - firstConfession.created_at
  )

  const confessionResult = {
    data: sortedConfessions,
    count: sortedConfessions.length
  }

  console.log('fetching all data result')

  return confessionResult
}

function getConfessionById(confessionId) {
  const confession = confessions.find(
    (currentConfession) => currentConfession.id === confessionId
  )

  if (!confession) {
    return {
      status: 404,
      type: 'json',
      body: { msg: 'not found' }
    }
  }

  if (!confession.text) {
    return {
      status: 500,
      type: 'send',
      body: 'broken'
    }
  }

  console.log(
    'found info with ' + confession.text.length + ' chars'
  )

  return {
    status: 200,
    type: 'json',
    body: confession
  }
}

function getConfessionsByCategory(category) {
  if (!allowedCategories.includes(category)) {
    return {
      status: 400,
      type: 'json',
      body: { msg: 'invalid category' }
    }
  }

  const categoryConfessions = confessions
    .filter(
      (confession) => confession.category === category
    )
    .reverse()

  return {
    status: 200,
    type: 'json',
    body: categoryConfessions
  }
}

function deleteConfession(confessionId) {
  const confessionIndex = confessions.findIndex(
    (confession) => confession.id === confessionId
  )

  if (confessionIndex === -1) {
    return {
      status: 404,
      type: 'json',
      body: { msg: 'not found buddy' }
    }
  }

  const deletedConfessions = confessions.splice(
    confessionIndex,
    1
  )

  console.log('deleted something')

  return {
    status: 200,
    type: 'json',
    body: {
      msg: 'ok',
      item: deletedConfessions[0]
    }
  }
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
}
