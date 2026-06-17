import { controller, httpGet, httpPost } from "inversify-express-utils";
import { inject } from "inversify";
import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";

@controller("/leads")
export class LeadController {

    constructor(
        @inject(LeadService)
        private leadService: LeadService
    ) {}

    @httpPost("/analyze")
    analyze(req: Request, res: Response) {
        return res.json(
            this.leadService.analyzeLeads()
        );
    }

    @httpGet("/:phone")
    getLead(req: Request, res: Response) {
        return res.json(
            this.leadService.getLeadByPhone(
                req.params.phone
            )
        );
    }

    @httpGet("/summary/all")
    getSummary(req: Request, res: Response) {
        return res.json(
            this.leadService.getLeadSummary()
        );
    }
}