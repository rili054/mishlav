const controllerWardsModel = require('../../models/wards/controllerWards.model')



const getAllByWardId = async (wardId) => {
  return await controllerWardsModel.findAllByWardId(wardId)
}

const assign = async (wardId, controllerId) => {
 
  const existing = await controllerWardsModel.findExisting(controllerId, wardId)
  if (existing) throw new Error('אשל"א כבר מוקצה לבקר זה')
  
  await controllerWardsModel.insert(controllerId, wardId)
}

const unassign = async (wardId, controllerId) => {
  await controllerWardsModel.deleteByIds(controllerId, wardId)
}

const removeByWardId = async (wardId) => {
  await controllerWardsModel.deleteByWardId(wardId)
}

module.exports = { getAllByWardId, assign, unassign, removeByWardId }
