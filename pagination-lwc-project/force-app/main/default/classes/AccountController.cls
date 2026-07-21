public with sharing class AccountController {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccDetails(String searchKey, Integer pageSize, Integer offsetSize) {
        String searchPattern = '%' + searchKey + '%';
        return [
            SELECT Id, Name, Industry
            FROM Account
            WHERE Name LIKE :searchPattern
            ORDER BY Name
            LIMIT :pageSize
            OFFSET :offsetSize
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Integer getAccCount(String searchKey) {
        String searchPattern = '%' + searchKey + '%';
        return [
            SELECT COUNT()
            FROM Account
            WHERE Name LIKE :searchPattern
        ];
    }
}
