const db = require('../models');
const Client = db.client; // Assuming you have a "client" model

const createClient = async (params) => {
  const { name, location, cover } = params;

  const clientItem = {
    name,
    location,
    cover,
  };

  const row = await Client.create(clientItem);

  if (row) {
    return row;
  }
  return null;
};

const updateClientById = async (clientId, updateBody) => {
  const { name, location, cover } = updateBody;

  const clientItem = {
    name,
    location,
    cover,
  };


  const row = await Client.update(clientItem, {
    where: { id: clientId },
  });
  return row;
};

const getClientById = async (id) => {
  return Client.findOne({ where: { id } });
};

const deleteClientById = async (clientId) => {
  const client = await getClientById(clientId);
  if (!client) return null;
  await client.destroy();
  return client;
};

module.exports = {
  createClient,
  getClientById,
  updateClientById,
  deleteClientById,
};
