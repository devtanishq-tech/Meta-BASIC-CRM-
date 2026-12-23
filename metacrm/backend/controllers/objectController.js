import * as recordModel from "../models/recordModel.js";



// this is acting like a commmon error Handler
const handle = (action) => async (req, res) => {
  try {
    res.json(await action(req));
  } catch (error) {
    console.error(error.message);
    res.status(error.status || 500).json({
      message: error.status ? error.message : "Server error",
    });
  }
};

export const listObjects = handle(() => recordModel.getObjects());
export const getMetadata = handle((req) => recordModel.getObjectMetadata(req.params.name));
export const listRecords = handle((req) => recordModel.getRecords(req.params.name));
export const createRecord = handle((req) => recordModel.createRecord(req.params.name, req.body));
export const updateRecord = handle((req) =>
  recordModel.updateRecord(req.params.name, req.params.id, req.body)
);
export const deleteRecord = handle((req) =>
  recordModel.deleteRecord(req.params.name, req.params.id)
);
