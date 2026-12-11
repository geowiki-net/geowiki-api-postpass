const assert = require('assert')
const Filter = require('@geowiki-net/geowiki-api/src/Filter')
const db = require('./src/dbTypePostpass')
const defines = require('@geowiki-net/geowiki-api')
const DBTypePostpass = require('../src/DBTypePostpass')
const config = require('./config.json')
const queryList = require('./queries.json')

const newQueryList = JSON.parse(JSON.stringify(queryList))

describe('Test running queries directly', function () {
  const postpass = new DBTypePostpass(config.url)

  describe('compile filter with tags, without bounds', function () {
    Object.entries(queryList).forEach(([query, def]) => {
      it(query, function (done) {
        const filter = new Filter(query)
        const result = db.compile(filter, {
          properties: defines.TAGS
        })

        postpass.execute({subRequests:[{parts:[{query: result[0]}]}]}, (err, result) => {
          if (err) {
            assert.fail(err)
            return done(err)
          }

          newQueryList[query].directquery = {
            expectedElements: result.elements.length
          }
          updateFile()

          if (def.directquery) {
            if ('expectedElements' in def.directquery) {
              assert.equal(result.elements.length, def.directquery.expectedElements)
            }
          }

          done()
        })
      })
    })
  })
})

function updateFile () {
  const fs = require('fs')

  if (config.updateExpectData) {
    const content = JSON.stringify(newQueryList, null, '  ') + '\n'
    fs.writeFileSync('test/queries.json', content)
  }
}

