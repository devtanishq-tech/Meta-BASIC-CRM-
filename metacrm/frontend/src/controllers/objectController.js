import { objectModel } from "../models/objectModel.js";

// Frontend controller: keeps API actions out of the React views.
export const objectController = {
  list: () => objectModel.list(),
  metadata: (name) => objectModel.metadata(name),
  records: (name) => objectModel.records(name),
  create: (name, data) => objectModel.create(name, data),
  update: (name, id, data) => objectModel.update(name, id, data),
  remove: (name, id) => objectModel.remove(name, id),
};
