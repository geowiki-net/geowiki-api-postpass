const assert = require('assert')
const Filter = require('@geowiki-net/geowiki-api/src/Filter')
const db = require('./src/dbTypePostpass')
const defines = require('@geowiki-net/geowiki-api')
const DBTypePostpass = require('../src/DBTypePostpass')
const config = require('./config.json')
const queryList = require('./queries.json')

describe('Test running queries directly', function () {
  const postpass = new DBTypePostpass(config.url)

  describe('compile filter with tags, without bounds', function () {
    Object.entries(queryList).forEach(([query, def]) => {
      it(query, function (done) {
        const filter = new Filter(query)
        const result = db.compile(filter, {
          properties: defines.TAGS
        })

        console.log('QUERY:', result[0])
        postpass.execute({subRequests:[{parts:[{query: result[0]}]}]}, (err, result) => {
          if (err) {
            assert.fail(err)
            return done(err)
          }

          console.log(result)
          done()
        })
      })
    })
  })
})


