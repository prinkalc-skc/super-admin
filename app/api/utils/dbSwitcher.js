const { PrismaClient } = require("@prisma/client");

const clients = {};

const getDB = (dbName) => {
  if (!clients[dbName]) {
    const url = `mysql://root:root@localhost:3307/${dbName}`;

    clients[dbName] = new PrismaClient({
      datasources: {
        db: {
          url,
        },
      },
    });
  }

  return clients[dbName];
};

module.exports = getDB;