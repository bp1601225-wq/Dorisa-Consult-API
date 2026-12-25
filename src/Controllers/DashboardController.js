import { DashboardServices } from "../Services/DashboardServices";
export const DashboardController = {
    async GetDashboard(req, res, next) {
        try {
            const dashboard = await DashboardServices();
            return res.status(200).json({
                success: true,
                message: "Dashboard fetched successfully",
                data: dashboard,
            });
        }
        catch (error) {
            next(error);
        }
    },
};
