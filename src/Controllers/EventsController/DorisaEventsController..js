import { CreateEventsSchema, UpdateEventsSchema } from "../../Validation/JoiEventsValidation";
import { DorisaEventsServices } from "../../Services/DorisaEventsServices";
export const DorisaEventsController = {
    // GET ALL EVENTS
    async GetAllEvents(req, res) {
        try {
            const data = await DorisaEventsServices.GetAllEvents();
            return res.status(200).json({
                message: "Events fetched successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to fetch events",
                error: err.message,
            });
        }
    },
    // CREATE EVENT
    async CreateEvents(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "Event image is required",
                });
            }
            req.body.Links = JSON.parse(req.body.Links);
            const { error, value } = CreateEventsSchema.validate(req.body, {
                abortEarly: false,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await DorisaEventsServices.CreateEvents({
                ...value,
                imageURL: req.file.filename,
            });
            return res.status(201).json({
                message: "Event created successfully",
                data,
            });
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to create event",
                error: err.message,
            });
        }
    },
    // UPDATE EVENT
    async UpdateEvents(req, res) {
        try {
            if (req.body.Links) {
                req.body.Links = JSON.parse(req.body.Links);
            }
            const { error, value } = UpdateEventsSchema.validate({
                ...req.body,
                id: req.params.id,
            }, {
                abortEarly: false,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await DorisaEventsServices.UpdateEvents({
                ...value,
                imageURL: req.file?.filename,
            });
            return res.status(200).json({
                message: "Event updated successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to update event",
                error: err.message,
            });
        }
    },
    // DELETE EVENT
    //   async DeleteEvents(req: Request, res: Response) {
    //     try {
    //       const data = await DorisaEventsServices.DeleteEvents(req.params.id);
    //       return res.status(200).json({
    //         message: "Event deleted successfully",
    //         data,
    //       });
    //     } catch (err: any) {
    //       return res.status(500).json({
    //         message: "Failed to delete event",
    //         error: err.message,
    //       });
    //     }
    //   },
};
