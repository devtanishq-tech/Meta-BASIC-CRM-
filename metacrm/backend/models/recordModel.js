// Generic engine: nothing here knows about "lead" or "contact"
import { db } from "../db.js";
import { queries } from "../database/queries.js";

function fail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

export async function getObjects() {// fetches the module data from databse like obejects name , like Lead and Company 
  const result = await db.query(queries.getObjects);
  return result.rows;
}
// this getObjectMetadata is responsible for fetching the full feature of a particular  object 

//using two query here find the lead data and then used that data to extract that lead meta data 
export async function getObjectMetadata(name) {
  const found = await db.query(queries.getObjectByName, [name]);
  const object = found.rows[0];
  if (!object) fail(404, "Object not found");

  const fields = await db.query(queries.getFieldsByObjectId, [object.id]);
  return { ...object, fields: fields.rows };
}

// When we do creation of record 
// when we do updation of record - then this validation function is responsible

function validateRecord(fields, input = {}) {
  const data = {};
  for (const field of fields) {
    const value = String(input[field.name] ?? "").trim();
    if (!value) {
      if (field.is_required) fail(400, `${field.label} is required`);
      continue;
    }
    if (field.field_type === "email" && !/^\S+@\S+\.\S+$/.test(value))
      fail(400, `${field.label} must be a valid email`);
    if (field.field_type === "number" && !Number.isFinite(Number(value)))
      fail(400, `${field.label} must be a number`);
    if (field.field_type === "select" && !field.options.includes(value))
      fail(400, `${field.label} has an invalid option`);
    data[field.name] = field.field_type === "number" ? Number(value) : value;
  }
  return data; // only fields defined in metadata are saved
}

export async function getRecords(name) {
  //  using this function getobjectMeta to fetch data
  const object = await getObjectMetadata(name);
  const result = await db.query(queries.getRecordsByObjectId, [object.id]);
  return result.rows;
}

export async function createRecord(name, input) {
  const object = await getObjectMetadata(name);
  const data = validateRecord(object.fields, input);
  const result = await db.query(queries.createRecord, [object.id, data]);
  return result.rows[0];
}

export async function updateRecord(name, id, input) {
  const object = await getObjectMetadata(name);
  const data = validateRecord(object.fields, input);
  const result = await db.query(queries.updateRecord, [data, id, object.id]);
  if (!result.rowCount) fail(404, "Record not found");
  return result.rows[0];
}

export async function deleteRecord(name, id) {
  const object = await getObjectMetadata(name);
  const result = await db.query(queries.deleteRecord, [id, object.id]);
  if (!result.rowCount) fail(404, "Record not found");
  return { message: "Record deleted" };
}
