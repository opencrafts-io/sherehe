import express from "express";
import {
  createEventController,
  getAllEventsController,
  getEventByIdController,
  updateEventController,
  deleteEventController,
  searchEventController,
  getEventbyOrganizerIdController,
  getEventByTagsController
} from "../Controllers/Event.controller.js";
import upload from '../Middleware/upload.js';

const router = express.Router();

import {verifyToken} from "../Middleware/jwt_token_verification.js";
import { paginate } from '../Middleware/paginate.js';

router.get("/search", verifyToken, searchEventController);
router.post("/" ,
  upload.fields([
    { name: 'event_card_image', maxCount: 1 },
    { name: 'event_poster_image', maxCount: 1 },
    { name: 'event_banner_image', maxCount: 1 }
  ]),verifyToken, createEventController);
router.get("/", paginate, getAllEventsController);
router.get("/:id",verifyToken,  getEventByIdController);
router.put("/:id",verifyToken, updateEventController);
router.delete("/:id",verifyToken, deleteEventController);
router.get("/organizer/:id",verifyToken, getEventbyOrganizerIdController);
router.get("/tags/:tags",verifyToken, getEventByTagsController);


export default router;