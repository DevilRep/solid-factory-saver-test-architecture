# Challenges and examples of solutions

This list outlines challenges and solutions to help you understand how this architecture works.

## Challenges
1. [Only reading the data from storage (the simplest code) - commits with the scope e1 (example 1)](#reading-the-data).
2. [Code lifecycle: adding a new separate field for one place](#adding-a-new-separate-field-for-one-place).
3. [Code lifecycle: adding a new separate field for all places](#adding-a-new-separate-field-for-all-places).
4. [Updating the required fields (usage of a saver)](#updating-the-required-fields).
5. [Updating the optional fields](#updating-the-optional-fields).
6. [Code lifecycle: switch from the simple field to the complex one](#switch-from-the-simple-field-to-the-complex-one-value-object).
7. [A business validation rule](#a-business-validation-rule).
8. [Code lifecycle: removing a field](#removing-a-field).
9. [Auth process](#auth-process) (additional separate action).
10. [Sign up](#auth-process).
11. [Checking access restrictions before an action](#checking-access-restrictions-before-an-action) (additional separate action).
12. [Implementation with a read-only property is still valid for places that require both read and write access](#implementation-with-a-read-only-property-is-still-valid-for-places-that-require-both-read-and-write-access).
13. [Saving changelogs while updating the data in storage](#saving-changelogs-while-updating-the-data-in-storage) (additional separate action)
14. [Returning array by HTTP](#returning-array-by-http).
15. Transactional updating.
16. Plain object for implementations.
17. Creating a new record.
18. Factories in entities.
19. Removing the record.

## Reading the data
This is the simplest use case - just get the data from storage and return it. This process includes the following steps:

1. The controller gets the data that was passed by HTTP.
2. The factory gets the raw data from storage using the specific method.
3. The factory creates a new entity object of the specific class using the raw data from the previous step.
4. The controller uses the entity object from the previous step to create a DTO object and return it via HTTP.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e1&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Adding a new separate field for one place
This one is a little harder because it shows how the code should be modified over time. Also this case shows the situation when there is necessary to add a new separate endpoint with more data. From the interface's point of view, a new interface should be created with the new field. That also means there should be created a new repository (or a new method for the existing one) should be created to get the value for this field from storage, and a new factory to pass this value to the new entity's constructor. From the implementation point of view, a new field should be added by updating the existing class or creating a new wrapper. The second approach is less ideal because it adds too much overhead for a simple field that is strictly meant for data storage.
So there are a few steps to add a new field:
1. Create new interfaces: for the entity, for the raw repository data, for the repository itself, and for the factory.
2. Create implementations for a new entity's constructor and a for the factory that will use it with the repositroy interface from the previous step.
3. Create an implementation for the repository.
4. Create a new route that will use the factory from the previous step, dto and set up all necessary dependencies.

For repository implementation, the same class could be used until it's small enough - consider having a few different repositories for the entity if there are too many functions, or combine them if they have almost the same result.
That's also relevant for the factory, but it's better to group methods for it by use cases.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e2&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Adding a new separate field for all places
First of all, it's related only to a specific interface. Second, this is a very specific case because it requires updating all existing code (that uses this interface) and adding a new field smoothly, without breaking changes and without changing the old code. Because we need to support both codebases (with and without the new field), it's better to set a default value for this field and return it for the entity when using the old code, while the new code uses the real value.
This approach is acceptable only when the field is required in all places; otherwise, consider using [the previous approach](#adding-a-new-separate-field-for-one-place).

There are a few steps to add a new field:
1. Update the entity interface: the field must be required. Update the raw repository data interface: the field must be optional. Update the implementation for the entity: it should set the default value if there is no value in the raw repository data.
2. Create new implementations for all repositories that use this interface.
3. Update dependencies and dto.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e3&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Updating the required fields
This is an interesting case because it also shows how to work with entity wrappers.

Key points:
* the controller creates an entity-like object using a factory
* the factory gets the data from storage, creates an object with fields that can be updated, and wraps it using an entity wrapper to conceal the updating process
* the controller calls the method from the entity-like object (so from the wrapper) that updates all fields at once
* the entity wrapper updates each field one by one in the entity and, using the link on the saver, updates the data in storage
* the controller creates a DTO to pass the result by HTTP

There are a few steps to do this:
1. Create a new interface that allows updating the field.
2. Create new interfaces for the entity wrapper to update the field: one for the wrapper itself and another one for the data that the wrapper expects.
3. Create a new interface for a saver - it should have a function that gets the raw data and returns nothing. Also, a new interface should be created for the raw data.
4. Create an interface for a factory.
5. Update entity's implementation to support the interface for the updating fields from the step 1.
6. Create an implementation of the entity wrapper that updates the values. The method updates the field and runs the saver's method to update the data in storage. It should have a few parameters for the constructor, including:
    * an object of a class that implements the interface for updating fields (from step 1)
    * a link to the saver
7. Create an implementation for the factory that works with the repository and the saver; pass both as constructor parameters. The factory returns an object that implements the entity wrapper interface and **should not allow direct field updates**.
8. Create an implementation for the saver (it could be added to the repository implementation or in a new class).
9. Create a new constoller's method, dto and add all necessary dependencies.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e4&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Updating the optional fields

In this case, the approach is to [add a new separate field for all places](#adding-a-new-separate-field-for-all-places) to avoid creating new interfaces. But the steps are the same as for [the previous one](#updating-the-required-fields).

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e5&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Switch from the simple field to the complex one (value object)

This case shows how to switch from a primitive value to a value object. There are two possible cases:
1. Switching updates the storage logic, but the value can still be converted to the same primitive (API response will not change).
2. Switching extends the field, and there is no option to return the value in the same primitive format (API response will change).

The first option allows saving compatibility by replacing the old field with the calculated one in the entity implementation.

The second option is more specific, because it leads to possible breaking changes. To avoid this, a new separate logic should be created, including a new API endpoint. This solution can bring some logical issues while the old API endpoint is available, but they have to be resolved based on the business requirements.
This example shows only the first option, because such situations are more common (like adding business requirements) and also because the second option should use [this approach](#adding-a-new-separate-field-for-one-place).

There are also two different scenarios:
1. A new value object class stores the data in the same way as the old field
2. A new value object class stores the data in another way (for example, it has two different fields instead of one)

There are a few steps to add a new field for the first scenario:
1. Create a value object class.
2. Create new entity interfaces with a new value object field: one for the read and another one - for updating the field.
3. Update the entity implementation using a value object instead of a primitive value. Old getters/setters should be updated as well and use the value object. The constructor should work with both types of data for compatibility. The old field can be marked as deprecated.
4. Now the old code works with the new field, but using the old interfaces. The next step is updating each workflow to use only the new field directly with the new interface from step 2. This action should be done one by one, one endpoint at a time.
5. When all workflows are updated, the old deprecated field can be removed completely from the implementation with the old interface that contains it.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e6a&type=commits&s=committer-date&o=desc) you can find commits that show this process.

The second scenario has to leave the old name of the field in the DTO for compatibility (for all cases). But other things are the same. The compatibility code for the update can be moved to the controller after switching to the new code in the domain layer. As for responses, the field can be defined as calculated in the DTO using the new one.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e6b&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## A business validation rule
There are two levels of validation:
* a validation before passing the data to the domain
* a validation inside the domain

The second part is also important because it helps to avoid issues if some of the pre-domain validation is absent for some reason. Also, it helps to maintain all models as valid and not process the wrong data. To add such rules, it's better to switch the field from a primitive value to a [value object](#switch-from-the-simple-field-to-the-complex-one-value-object).

Such changes can lead to breaking changes - consider checking whether the old data in storage fits the new requirements and prepare a migration if needed.

The key point in this process is that the data is validated when an entity object is created - it means if the object exists, it is valid: the factory creates each value object for the entity fields and passes them to the entity constructor.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e7&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Removing a field

This is a breaking change. First of all, the field should be marked as deprecated on the API side (DTO and documentation). Second, the field should become optional. Third, consider to create a separate endpoint using versioning that will allow to work without this field - in some cases it's not necessary and the field can be removed in a major release.

The strategy should be the same as the one used for [refactoring](#switch-from-the-simple-field-to-the-complex-one-value-object).

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e8&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Auth process

There are four different possible cases:
1. Session auth: the project controls session storage
2. Session auth, an external lib controls session storage
3. JWT tokens auth, the project handles the tokens
4. JWT tokens auth, an external lib handles the tokens

For some of these cases, some workflows are almost the same. For example, sign in:
* a factory gets the raw data by email
* the factory creates an entity using the raw data and wraps it using a specific wrapper that can work with passwords (the password wrapper). This wrapper has a method that will be called to compare the passwords. The factory passes the user's password using a value object. Another wrapper will provide the specific auth data (session ID or JWT tokens) - the auth wrapper. Both wrappers have the same method signIn, but the results of these methods are different - only the auth wrapper should return the data. The auth wrapper implementation must use the password wrapper as a parameter for the constructor.
* the controller calls the method from the wrapper and passes the provided password as a string
* the auth wrapper passes the data to the password wrapper. The password wrapper's method creates a value object from the provided password and compares it with the existing one using the method from the value object.
* the auth wrapper creates an auth data

### Session auth, the project controls session storage

Getting the user data by a session ID should be implemented using a [read-from-storage](#reading-the-data) approach. The sign-in workflow uses an auth wrapper that has a link to a saver to create a session. The saver gets the user ID and returns a new session ID. Then the session ID can be added to the cookies.

### Session auth, an external lib controls session storage

Because the external lib returns the session data, there is no sense in creating a method to get the user data by session ID; instead, the data could simply [be read from storage by user ID](#reading-the-data). Setting the session in this case should be outside of the domain logic.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e9a&type=commits&s=committer-date&o=desc) you can find commits that show this process.

### JWT tokens auth, the project handles the tokens

To cover this case, a new value object with some methods for ecnryption/decryption should be created. This value object can be added to the entity wrapper, because the field with it is required only in some cases. The value object should have a few static methods for creating a new object; this helps to deal with the encryption/decryption problem while creating a new value object (the encryption/decryption have to be async).

Key points for auth while passing an access JWT token:
* a factory creates a value object from the JWT token. The value object contains both encrypted and decrypted data
* the same factory gets the data from storage using the decrypted data from the value object
* the factory creates an entity object with read-only fields
* the auth wrapper returns two tokens as value objects, and the controller returns them by HTTP.

Key points for auth while passing a refresh JWT token:
* a factory creates a value object from the JWT token. The value object contains both encrypted and decrypted data
* the same factory gets the data from storage using the decrypted data from the value object
* the factory creates an entity object and wraps it using the wrapper that adds new access and refresh tokens; the values for them the factory creates itself using a value object for JWT tokens.

**Note**: the request to storage for getting the data is used to ensure the entity still exists in storage; otherwise, the repository/factroy throws an exception.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e9b&type=commits&s=committer-date&o=desc) you can find commits that show this process for JWT tokens.

### JWT tokens auth, an external lib handles the tokens

Because the external lib covers the decryption, this case can also use the simplest way to get the user data - just by user ID. The sign-in process can rely on the password check only, while generating the tokens should be called outside the domain level.

The refresh token can be handled using the same approach as for [the previous case](#jwt-tokens-auth-the-project-handles-the-tokens) or, if the external lib supports it, on its own.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e9c&type=commits&s=committer-date&o=desc) you can find commits that show this process for JWT tokens.

## Sign up

This case faces two issues:
* where should be checked whether a user exists or not?
* who should call the save action: a controller or a factory?

The first issue is related to the place: the factory or the entity's constructor. Both approaches have some pros and cons. But due to the statement that an entity object should be valid, it's better to move this logic to the entity's constructor.

The second issue relates to the fact that the factory shouldn't call entity objects' functions - it should only create an object, while the controller calls the function. But this means an entity object should be created before this call, and it can't be the registered user, because the function call should register him. To deal with this part, it's better to look at such an object as an unregistered user. Such a user can't have an ID. Additionally, the object has only one method that registers the user and returns a new object that describes the registered user.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e10&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Checking access restrictions before an action

This case use the next approach: an entity wrapper checks if the current user has access to the action or not. The wrapper receives two objects in the constructor: an object for checks and the current authorized user. The constructor makes the decision and throws an exception if needed.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e11&type=commits&s=committer-date&o=desc) you can find commits that show this process.

## Implementation with a read-only property is still valid for places that require both read and write access

This is a very important problem. Long story short: TypeScript allows using classes with only getters where an interface requires write access also. 
[Here](https://github.com/microsoft/TypeScript/issues/8496), [here](https://github.com/microsoft/TypeScript/issues/59382), and [here](https://github.com/microsoft/TypeScript/issues/27538) you can get more details about this issue.

[This is an example](https://github.com/DevilRep/solid-factory-saver-test-architecture/blob/05b075753eae5a9ffe135fa2a6d7cf8465ce7001/src/domains/post/factories/editable-post.factory.ts) of the issue in this project. The object of the class ReadablePostAllowedToOwnerOnly implements the interface IReadablePost, and it is passed to the EditablePost wrapper that expected an object that implements IWritablePost. TypeScript does not see any issues with that, but Javascript sees while processing the code: there are no setters for the fields title and description. 

Basically, there are a few solutions to deal with it:
* Branded types
* custom getters/setters

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e12&type=commits&s=committer-date&o=desc) you can find an example how to use branded types for this issue.

## Saving changelogs while updating the data in storage

There are a few options for implementing this. First of all, there could be a few different formats for changelogs:
* with the same fields as the entity has
* with common fields

The second option means a field stores the data as JSON, with all values for the entity fields.

Second, there are a few options for the process:
* snapshots: points that contain the state of the entity before and after changes that are used to create a changelog
* preceding changelogs: the system finds the difference, creates a changelog and applies changes based on this changelog
* updating the changelog while applying the changes to the field

The first option includes these steps:
* create a snapshot from the current entity
* update entity fields
* create another snapshot from the updated entity
* create a changelog based on both snapshots
* save the entity's data and changelog in one saver's request

Pros:
* the changelog can store the data in any format, and this logic can be changed separately from other processes

Cons:
* possible missed changes while adding a new field: it should be added in a few places, including the logic of creating a changelog and updating the entity's fields. As a result - there is a change, but there isn't a changelog

Another option - preceding changelogs. It works the next way:
* find the difference between the current entity data and new data for update
* create a changelog based on required changes. The changelog doesn't store the same data; it stores only the difference
* update the entity's fields using the changelog, not the data provided by the user data
* save the entity's data and changelog in one saver's request

This option requires having a function/wrapper to update only specific fields, not all at the same time (all fields should be optional).

Pros:
* if changes are applied to the entity, it means there is a changelog for that for sure
* changelog stores the difference that can be applied again using the same function to get the same result

Cons:
* there are still two places (excluding saving the data to storage) that should be updated while adding a new field. But missing at least one part doesn't allow to apply changes - both parts must exist. 

The third option is based on another idea: updating the changelog while updating the entity's data. Here is its workflow:
* create a changelog using a factory and pass it to the entity
* wrap the entity in another wrapper that implements the writable interface (allows updating some fields one by one). 
* updating the fields one by one (in the same way as for other options). Now the new wrapper from the previous step passed the data to the wrapped object and updated the changelog
* save the entity's data and changelog in one saver's request

Pros:
* both places (excluding saving the data to storage) that should be updated to support changes for a field are related and can't be skipped accidentally, because there are two implementations for the writable interface: adding the field to the interface and creating a new factory require implementing setters for the wrapper.
* updating the changelog is separate from other logic without downsides

Cons:
* none

Let's go back to the changelog itself. The approach with storing changes in JSON format is very handy, because it helps to avoid updating the logic for the last step (save the entity's data and changelog in one saver's request) for all workflows when a new field should be added, while the first option with the same fields as for the entity requires updating this part also.

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e13&type=commits&s=committer-date&o=desc) you can find an example with the third workflow and the second option of storing the data.

## Returning array by HTTP

This challenge reveal another interesting problem: how should be created a several objects? Obviously, it should be done by a factory. But what should be as a result of that creation? There are two options:
* the factory returns an array of object
* the factory creates a wrapper that contains the array of object

The first option is simple and can be used in simplest case. The second one requires additional class (that could be generic). That class also can handle some additional features, like pagination data (limit, page, total items and total pages).

[Here](https://github.com/search?q=repo%3ADevilRep%2Fsolid-factory-saver-test-architecture+e14&type=commits&s=committer-date&o=desc) you can find an example with the pagination.