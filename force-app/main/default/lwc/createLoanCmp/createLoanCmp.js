import { LightningElement,api,wire,track } from 'lwc';

export default class CreateLoanCmp extends LightningElement {

    isCoApplicant=false;
    isSalaried=false;

    @track loanApplication = {
        name:''
    };


    loanApplication = {};

    handleChange(event) {
        const { name, value } = event.target;

        this.loanApplication = {
            ...this.loanApplication,
            [name]: value
        };
    }
    handleLookupChange(){
         const field = event.target.name;

        this.loanApplication = {
            ...this.loanApplication,
            [field]: event.detail.recordId
        };

        console.log(this.loanApplication);
    }
}