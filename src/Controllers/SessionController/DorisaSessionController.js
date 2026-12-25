import { DorisaSessionService } from "../../Services/Dorisa_Sessions_Service";
import { SessionSchema, EditSessionSchema } from "../../Validation/JoiSessionValidation";
export const DorisaSessionController = {
    // GET ALL SESSIONS
    async GetAllSessions(req, res) {
        try {
            const data = await DorisaSessionService.GetAllSessions();
            return res.status(200).json({
                message: "Sessions fetched successfully",
                data,
            });
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to fetch sessions",
                error: err.message,
            });
        }
    },
    // CREATE SESSION
    async CreateSessions(req, res) {
        try {
            const { error, value } = SessionSchema.validate(req.body, {
                abortEarly: false,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            const data = await DorisaSessionService.CreateSession(value);
            return res.status(201).json({
                message: "Session created successfully",
                data,
            });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Failed to create session",
                error: error.message,
            });
        }
    },
    // EDIT SESSION
    async EditSessions(req, res) {
        try {
            const { error, value } = EditSessionSchema.validate({
                ...req.body,
                id: req.params.id,
            });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    error: error.details[0].message,
                });
            }
            const data = await DorisaSessionService.EditSessions(value);
            return res.status(200).json({
                message: "Session updated successfully",
                data,
            });
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to update session",
                error: err.message,
            });
        }
    },
    // DELETE SESSION
    //   async DeleteSessions(req: Request, res: Response) {
    //     try {
    //       const { id } = req.params;
    //       const data = await DorisaSessionService.DeleteSession(id);
    //       return res.status(200).json({
    //         message: "Session deleted successfully",
    //         data,
    //       });
    //     } catch (err: any) {
    //       console.log(err);
    //       return res.status(500).json({
    //         message: "Failed to delete session",
    //         error: err.message,
    //       });
    //     }
    //   },
};
