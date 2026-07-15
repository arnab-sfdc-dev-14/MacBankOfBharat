public with sharing class CreateLeadForLoanController{

    @AuraEnabled
    public static Boolean createLead(LeadWCreaterapper wrapper){
        System.debug('Wrapper @@: ' +wrapper);

        Lead ld = new Lead();
        ld.FirstName = wrapper.firstName;
        ld.LastName = wrapper.lastName;
        ld.LeadSource = wrapper.leadSource;
        ld.Type__c = wrapper.leadType;
        ld.Phone = wrapper.phone;
        ld.Email = wrapper.email;
        ld.Company = 'Mac Bank Of Bharat';
        ld.Status ='Open - Not Contacted';
        

        try{
            insert ld;
            return true;
        }catch(Exception e){
            ErrorLogger.createErrorLogs(e.getMessage(),e.getStackTraceString(),String.valueOf(e.getCause()),'CreateLeadForLoanController');
            return false;
        }
        
    }

    public class LeadWCreaterapper{
        @AuraEnabled public string firstName{get;set;}
        @AuraEnabled public string lastName{get;set;}
        @AuraEnabled public string leadSource{get;set;}
        @AuraEnabled public string leadType{get;set;}
        @AuraEnabled public string phone{get;set;}
        @AuraEnabled public string email{get;set;}
    }
}