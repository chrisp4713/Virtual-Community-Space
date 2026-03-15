import express from 'express';
import eventData from '../data/events.js';
import EventsController from '../controllers/events.js'



const router = express.Router();

router.get('/', EventsController.getEvents);

router.get('/:eventId', EventsController.getEventById);

export default router;