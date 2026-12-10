@IsTest
private class eSignRequestControllerTest {

    @TestSetup
    static void createTestData() {

        List<eSign_Request__c> requests =
            new List<eSign_Request__c>();

        requests.add(new eSign_Request__c(
            Name = 'NDA Agreement',
            Sent_To__c = 'john@example.com',
            Signing_Status__c = 'Signed',
            Sent_On__c = Date.today()
        ));

        requests.add(new eSign_Request__c(
            Name = 'Service Agreement',
            Sent_To__c = 'alex@example.com',
            Signing_Status__c = 'Not signed',
            Sent_On__c = Date.today()
        ));

        insert requests;
    }

    @IsTest
    static void testGetESignRequests() {

        Test.startTest();

        List<eSign_Request__c> results =
            eSignRequestController.getESignRequests();

        Test.stopTest();

        System.assertEquals(2, results.size());

        System.assertNotEquals(
            null,
            results[0].Id
        );
    }
}