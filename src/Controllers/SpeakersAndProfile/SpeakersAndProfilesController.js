import { SpeakersSchema, UpdateSpeakersSchema, } from "../../Validation/JoiSpeakersAndProfiles";
import { DorisaSpeakersServices } from "../../Services/SpeakersService";
export const DorisaSpeakersController = {
    // GET ALL SPEAKERS
    async GetAllSpeakers(req, res) {
        try {
            const data = await DorisaSpeakersServices.GetAllSpeakers();
            return res.status(200).json({
                message: "Speakers fetched successfully",
                data,
            });
        }
        catch (err) {
            return res.status(500).json({
                message: "Failed to fetch speakers",
                error: err.message,
            });
        }
    },
    // CREATE SPEAKER
    async CreateSpeaker(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "Speaker image is required",
                });
            }
            const speakerData = {
                ...req.body,
                SpeakerImageURL: req.file.filename,
            };
            console.log("FILE:", req.file);
            console.log("SPEAKER DATA:", speakerData);
            const { error, value } = SpeakersSchema.validate(speakerData, { abortEarly: false });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            console.log("VALIDATED DATA:", value);
            const data = await DorisaSpeakersServices.CreateSpeaker({
                ...value,
                SpeakerImageURL: req.file.filename,
            });
            return res.status(201).json({
                message: "Speaker created successfully",
                data,
            });
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to create speaker",
                error: err.message,
            });
        }
    },
    // UPDATE SPEAKER
    async UpdateSpeaker(req, res) {
        try {
            console.log(`incoming  data is`, req.body);
            const { error, value } = UpdateSpeakersSchema.validate(req.body, { abortEarly: false });
            if (error) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.details.map((item) => item.message),
                });
            }
            // Handle speaker image upload when file upload is enabled
            // if (req.file) {
            //   value.SpeakerImageURL = req.file.filename;
            // }
            const data = await DorisaSpeakersServices.UpdateSpeaker(value);
            return res.status(200).json({
                message: "Speaker updated successfully",
                data,
            });
        }
        catch (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to update speaker",
                error: err.message,
            });
        }
    }
};
