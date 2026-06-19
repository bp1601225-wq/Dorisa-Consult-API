import { Request, Response } from "express";
import { TicketPriority, TicketStatus } from "../generated/prisma/client";
import { TicketServices } from "../services/ticketsServices";

export const TicketController = {

  async GetAllTickets(req: Request, res: Response) {
    try {

      const user = req.user;

      const fetchedData = await TicketServices.GetAllTickets(user);

      return res.status(200).json({
        message: "Tickets fetched successfully",
        data: fetchedData
      });

    } catch (error: any) {

      console.log(error);

      return res.status(500).json({
        message: "Failed to fetch tickets",
        error: error.message
      });

    }
  },

  async CreateTicket(req: Request, res: Response) {

    try {

      const incomingData = req.body;

      const createdTicket =
        await TicketServices.CreateTicket(incomingData);

      return res.status(200).json({
        message: "Ticket created successfully",
        data: createdTicket
      });

    } catch (error: any) {

      console.log(error);

      return res.status(500).json({
        message: "Failed to create ticket",
        error: error.message
      });

    }

  },

  async UpdateTicketStatus(req: Request, res: Response) {

    try {

      const id = req.params.id as string;

      const { status } = req.body;

      const updatedTicket =
        await TicketServices.updateTicketStatus(
          id,
          status as TicketStatus
        );

      return res.status(200).json({
        message: "Ticket status updated successfully",
        data: updatedTicket
      });

    } catch (error: any) {

      console.log(error);

      return res.status(500).json({
        message: "Failed to update ticket status",
        error: error.message
      });

    }

  },

  async UpdateTicketPriority(req: Request, res: Response) {

    try {

      const id = req.params.id as string;

      const { priority } = req.body;

      const updatedTicket =
        await TicketServices.updateTicketPriority(
          id,
          priority as TicketPriority
        );

      return res.status(200).json({
        message: "Ticket priority updated successfully",
        data: updatedTicket
      });

    } catch (error: any) {

      console.log(error);

      return res.status(500).json({
        message: "Failed to update ticket priority",
        error: error.message
      });

    }

  },

  async DeleteTicket(req: Request, res: Response) {

    try {

      const id = req.params.id as string;

      const deletedTicket =
        await TicketServices.deleteTicket(id);

      return res.status(200).json({
        message: "Ticket deleted successfully",
        data: deletedTicket
      });

    } catch (error: any) {

      console.log(error);

      return res.status(500).json({
        message: "Failed to delete ticket",
        error: error.message
      });

    }

  },

  async GetTicketById(req: Request, res: Response) {
  try {

    const id = req.params.id as string;

    const returnedData =
      await TicketServices.GetTicketById(id);

    return res.status(200).json({
      message: "Ticket fetched successfully",
      data: returnedData
    });

  } catch (error: any) {

    console.log(error);

    return res.status(500).json({
      message: "Failed to fetch ticket",
      error: error.message
    });

  }

},

async Ticketscomments(req: Request, res: Response) {
  try {

    const { ticketId, userId, message } = req.body;

    const returnedData =
      await TicketServices.Ticketscomments(
        ticketId,
        userId,
        message
      );

    return res.status(201).json({
      message: "Comment created successfully",
      data: returnedData
    });

  } catch (error: any) {

    console.log(error);

    return res.status(500).json({
      message: "Failed to create comment",
      error: error.message
    });

  }
},

async DeleteTicketComment(req: Request, res: Response) {
  try {

    const id = req.params.id as string;

    const returnedData =
      await TicketServices.DeleteTicketComment(id);

    return res.status(200).json({
      message: "Comment deleted successfully",
      data: returnedData
    });

  } catch (error: any) {

    console.log(error);

    return res.status(500).json({
      message: "Failed to delete comment",
      error: error.message
    });

  }
},

async UpdateTicketComment(req: Request, res: Response) {
  try {

    const id = req.params.id as string;

    const { message } = req.body;

    const returnedData =
      await TicketServices.UpdateTicketComment(id, message);

    return res.status(200).json({
      message: "Comment updated successfully",
      data: returnedData
    });

  } catch (error: any) {

    console.log(error);

    return res.status(500).json({
      message: "Failed to update comment",
      error: error.message
    });

  }
}



};