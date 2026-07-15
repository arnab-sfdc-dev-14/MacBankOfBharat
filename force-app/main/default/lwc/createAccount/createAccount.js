import { LightningElement, api , wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import checkDuplicateinSF from '@salesforce/apex/CreateAccount.checkDuplicateinSF';
export default class CreateAccount extends NavigationMixin(LightningElement) {

    @api recordId;

    async handleSubmit(event) {
        event.preventDefault();
        const fields = event.detail.fields;
        try {
            const duplicate = await checkDuplicateinSF({accountName: fields.Name});
            if (duplicate) {
                return;
            }else{
                this.template.querySelector('lightning-record-edit-form').submit(fields);
                this.handleSuccess();

            }
        }
        catch(error){
            var errorMsg = JSON.stringify(error);
            this.handleError();
        }

    }

    handleSuccess(){
    // Success Toast
    this.dispatchEvent(
        new ShowToastEvent({
            title: 'Success',
            message: 'Account created successfully.',
            variant: 'success'
        })
    );
    this.handleCancel();
    }

    handleError(event){
        //Error Toast
    this.dispatchEvent(
        new ShowToastEvent({
            title: 'Error',
            message: 'Something Went Wrong! Please contact admin.',
            variant: 'error'
        })
    );
    this.handleCancel();
    }


    handleCancel(){
        this[NavigationMixin.Navigate]({
            type:'standard__objectPage',
            attributes:{
                objectApiName:'Account',
                actionName:'list'
            },
            state:{
                filterName:'Recent'
            }
        });
    }
}