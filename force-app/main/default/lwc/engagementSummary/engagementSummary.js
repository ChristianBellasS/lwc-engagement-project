import { LightningElement, api, wire } from 'lwc';
import getEngagementData from '@salesforce/apex/EngagementSummaryController.getEngagementData';
import createFollowUpTask from '@salesforce/apex/EngagementSummaryController.createFollowUpTask';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

export default class EngagementSummary extends LightningElement {

    @api recordId;

    opportunityAmount = 0;
    completedTasks = 0;
    upcomingEvents = 0;

    wiredResult;

    @wire(getEngagementData, { engagementId: '$recordId' })
    wiredEngagement(result) {
        this.wiredResult = result;
        if (result.data) {
            this.opportunityAmount = result.data.opportunityAmount;
            this.completedTasks = result.data.completedTasks;
            this.upcomingEvents = result.data.upcomingEvents;
        } else if (result.error) {
            console.error(result.error);
        }
    }

    handleFollowUp() {
        createFollowUpTask({ engagementId: this.recordId })
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Follow-up Task created',
                        variant: 'success'
                    })
                );

                return refreshApex(this.wiredResult);
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: 'Error creating task',
                        variant: 'error'
                    })
                );
                console.error(error);
            });
    }
}
