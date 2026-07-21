@isTest
private class AccountControllerTest {

    @TestSetup
    static void setup() {
        List<Account> accounts = new List<Account>();
        for (Integer i = 1; i <= 20; i++) {
            accounts.add(new Account(
                Name = 'Test Account ' + i,
                Industry = 'Technology'
            ));
        }
        insert accounts;
    }

    @isTest
    static void testGetAccDetails() {
        Test.startTest();
        List<Account> result = AccountController.getAccDetails('Test', 5, 0);
        Test.stopTest();

        System.assertEquals(5, result.size(), 'Should return 5 records for the first page');
    }

    @isTest
    static void testGetAccDetailsWithOffset() {
        Test.startTest();
        List<Account> result = AccountController.getAccDetails('Test', 5, 15);
        Test.stopTest();

        System.assertEquals(5, result.size(), 'Should return remaining 5 records');
    }

    @isTest
    static void testGetAccCount() {
        Test.startTest();
        Integer count = AccountController.getAccCount('Test');
        Test.stopTest();

        System.assertEquals(20, count, 'Should count all 20 matching accounts');
    }
}
