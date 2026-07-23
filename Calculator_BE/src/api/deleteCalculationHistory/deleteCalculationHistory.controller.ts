import {Request, Response} from 'express';
import {deleteCalculationHistoryService} from './deleteCalculationHistory.service';
import {HTTP_STATUS} from '../../constants/httpCode';
import {HTTP_ERROR_MESSAGE} from '../../constants/httpErrorMessage';
import {HTTP_SUCCESS_MESSAGE} from '../../constants/httpSuccessMessage';


export class DeleteCalculationHistoryController {

    public async deleteCalculationById(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const id = Number(req.params.id);

            if(Number.isNaN(id) || id <= 0) {
                return res.status(HTTP_STATUS.BAD_REQUEST).json({
                    message: HTTP_ERROR_MESSAGE.INVALID_ID,
                });
            }


            const isDeleted = 
                        await deleteCalculationHistoryService.deleteCalculationById(id);
            
            if (!isDeleted) {
                return res.status(HTTP_STATUS.NOT_FOUND).json({
                    message: HTTP_ERROR_MESSAGE.CALCULATION_NOT_FOUND,
                });
            }


            return res.status(HTTP_STATUS.OK).json({
                message: HTTP_SUCCESS_MESSAGE.CALCULATION_DELETED,
            });
        } catch (error) {
            console.error('Error in deleteCalculationById:', error);

            return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                message: HTTP_ERROR_MESSAGE.DELETE_FAILED,
            });
          }
    }

    public async deleteAllCalculations(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const deletedCount = 
                        await deleteCalculationHistoryService.deleteAllCalculations();
            
            return res.status(HTTP_STATUS.OK).json({
                message: HTTP_SUCCESS_MESSAGE.ALL_CALCULATIONS_DELETED,
                deletedCount,
            });
        } catch (error) {
            console.error('Error in deleteAllCalculations:', error);

            return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                message: HTTP_ERROR_MESSAGE.DELETE_FAILED,
            });
        }
    }


}

export const deleteCalculationHistoryController =

    new DeleteCalculationHistoryController() ;