import { LightningElement,api,wire,track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent'; 
import createLead from '@salesforce/apex/CreateLeadForLoanController.createLead';
export default class CreateLeadForLoan extends NavigationMixin (LightningElement) {

    @api recordId;
    sourceOptions = [
        {label:'Phone',value:'Phone Inquiry'},
        {label:'Web',value:'Web'},
        {label:'Other',value:'Other'}
    ];

    typeOptions = [
        {label:'Loan',value:'Loan'},
        {label:'Account',value:'Account'},
        {label:'Insurance',value:'Insurance'}
    ];
   @track leadRecord = {
        firstName: '',
        lastName: '',
        sourceValue: '',
        typeValue: ''
    };
    handleChange(){
        const {name,value} = event.target;
        this.leadRecord = {
            ...this.leadRecord,
            [name]: value
        };
        console.log('this.leadRecord@@: ' ,JSON.stringify(this.leadRecord));
    }

    handleSave(){
        const payload = {
            firstName : this.leadRecord.firstName,
            lastName: this.leadRecord.lastName,
            leadSource: this.leadRecord.sourceValue,
            leadType: this.leadRecord.typeValue,
            phone: this.leadRecord.phone,
            email: this.leadRecord.email,
        };
        createLead({wrapper:payload})
        .then((result =>{
            if(result){
                this.successToast();
            }
            else{
                this.errorToast();
            }
            this.navigateToRecetlyViewed();

        })).catch((error =>{
            console.log('Error@@ ' ,error);
            this.errorToast();
            this.navigateToRecetlyViewed();
        }));
    }

    navigateToRecetlyViewed(){
        this[NavigationMixin.Navigate]({
            type:'standard__objectPage',
            attributes:{
                objectApiName:'Lead',
                actionName:'list'
            },
            state:{
                filterName:'Recent'
            }
        });

    }

    successToast(){
        const event = new ShowToastEvent({
            title:'Success!',
            message:'Lead generated successfully!',
            type:'dismissable',
            variant:'success'
        });

        this.dispatchEvent(event);
    }

    errorToast(){
        const event = new ShowToastEvent({
            title:'Error!',
            message:'Something Went Wrong!',
            type:'dismissable',
            variant:'error'
        });

        this.dispatchEvent(event);
    }
}