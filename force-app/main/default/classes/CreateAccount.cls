/**********************************************************
 * @Author : Arnab Banerjee
 * Created Date : 29 Jun 2026
 * Last Modified Date : 
 * Last Modified By :
 * Description : This class is created as a controller class for Create Account LWC. This is used in creation of accounts
 *              for Bank of Bharat application
 *********************************************************/
public with sharing class CreateAccount {

/*@description: This method is for creation of Account records.
*@created Date : 29 June 2026
*@author: Arnab Banerjee
*/
    
 @AuraEnabled
 public static void createAccount(AccountWrapper insertData){
    AccountWrapper wrapperData = new AccountWrapper();
    System.debug('insertData@@: ' +insertData);
    
 }

 @AuraEnabled
 public static Boolean checkDuplicateinSF(String name){
    try {

        List<Account> existList = [SELECT Id FROM Account WHERE Name =:name ORDER BY CreatedDate DESC LIMIT 1];
        Boolean isDuplicate = existList.size()>0 ? TRUE : FALSE;
        return isDuplicate;
        
    } catch (Exception e) {
        throw new AuraHandledException(e.getMessage());
    }
 }

 public class AccountWrapper{
    @AuraEnabled public String accountName{ get; set; }
    @AuraEnabled public String accountRating{ get; set; }
    @AuraEnabled public String accountIndustry{ get; set; }
    @AuraEnabled public String accountSource{ get; set; }
}

}