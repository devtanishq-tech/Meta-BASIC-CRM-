import { Router } from "express";
import * as objectController from "../controllers/objectController.js";

const router = Router();
router.get("/", objectController.listObjects);
router.get("/:name/metadata", objectController.getMetadata);
router.get("/:name/records", objectController.listRecords);
router.post("/:name/records", objectController.createRecord);
router.put("/:name/records/:id", objectController.updateRecord);
router.delete("/:name/records/:id", objectController.deleteRecord);

export default router;
