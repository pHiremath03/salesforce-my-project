public with sharing class eSignRequestController {

    @AuraEnabled(cacheable=true)
    public static List<eSign_Request__c> getESignRequests(
        Integer pageNumber,
        Integer pageSize
    ) {
        if (pageNumber == null || pageNumber < 1) {
            pageNumber = 1;
        }

        if (pageSize == null || pageSize < 1) {
            pageSize = 10;
        }

        Integer offsetValue = (pageNumber - 1) * pageSize;

        return [
            SELECT Id,
                   Name,
                   Sent_To__c,
                   Signing_Status__c,
                   Sent_On__c
            FROM eSign_Request__c
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT :pageSize
            OFFSET :offsetValue
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Integer getTotalRecords() {
        return [
            SELECT COUNT()
            FROM eSign_Request__c
            WITH USER_MODE
        ];
    }
}