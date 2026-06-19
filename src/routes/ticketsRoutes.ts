import { Router } from "express";
import { TicketController } from "../controllers/ticketController";
import { AllowedRoles } from "../middleware/AllowedRoles";

export const ticketRoutes = Router();

ticketRoutes.get(
  "/get-all-tickets",
  TicketController.GetAllTickets
);

ticketRoutes.get(
  "/get-ticket/:id",
//   AllowedRoles("Admin"),
  TicketController.GetTicketById
);

ticketRoutes.post(
  "/create-ticket",
  TicketController.CreateTicket
);

ticketRoutes.put(
  "/update-ticket-status/:id",
  AllowedRoles("Admin"),
  TicketController.UpdateTicketStatus
);

ticketRoutes.put(
  "/update-ticket-priority/:id",
  AllowedRoles("Admin"),
  TicketController.UpdateTicketPriority
);

ticketRoutes.delete(
  "/delete-ticket/:id",
//   AllowedRoles("Admin"),
  TicketController.DeleteTicket
);


ticketRoutes.post(
  "/ticket-comments",
  TicketController.Ticketscomments
);

ticketRoutes.put(
  "/ticket-comments/:id",
  TicketController.UpdateTicketComment
);

ticketRoutes.delete(
  "/ticket-comments/:id",
  TicketController.DeleteTicketComment
);