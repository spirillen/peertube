import * as Sequelize from 'sequelize'
import { QueryTypes } from 'sequelize'

async function up (utils: {
  transaction: Sequelize.Transaction
  queryInterface: Sequelize.QueryInterface
  sequelize: Sequelize.Sequelize
}): Promise<void> {
  const batchSize = 2000

  // ---------------------------------------------------------------------------
  // Do not use transaction on purpose, to speed up chunk updates
  // ---------------------------------------------------------------------------

  // Fill "actor"."accountId"
  while (true) {
    const query = `UPDATE "actor" SET "accountId" = "account"."id" ` +
      `FROM "account" WHERE "account"."actorId" = "actor"."id"`

    const rows = await utils.sequelize.query(query, {
      type: QueryTypes.UPDATE,
      replacements: { limit: batchSize }
    })

    const rowsUpdated = rows.length

    if (rowsUpdated < batchSize) {
      break
    }
  }

  // Fill "actor"."videoChannelId"
  while (true) {
    const query = `UPDATE "actor" SET "videoChannelId" = "videoChannel"."id" ` +
      `FROM "videoChannel" WHERE "videoChannel"."actorId" = "actor"."id"`

    const rows = await utils.sequelize.query(query, {
      type: QueryTypes.UPDATE,
      replacements: { limit: batchSize }
    })

    const rowsUpdated = rows.length

    if (rowsUpdated < batchSize) {
      break
    }
  }

  // ---------------------------------------------------------------------------

  {
    await utils.sequelize.query(`ALTER TABLE "account" DROP COLUMN "actorId"`, { transaction: utils.transaction })
    await utils.sequelize.query(`ALTER TABLE "videoChannel" DROP COLUMN "actorId"`, { transaction: utils.transaction })
  }
}

function down (options) {
  throw new Error('Not implemented.')
}

export {
  down,
  up
}
