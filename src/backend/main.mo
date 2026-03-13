import Text "mo:core/Text";
import List "mo:core/List";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Iter "mo:core/Iter";
import Array "mo:core/Array";


actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Application Types
  type StaffMember = {
    id : Text;
    name : Text;
    role : Text;
    department : Text;
    avatarUrl : Text;
    bio : Text;
  };

  module StaffMember {
    public func compare(left : StaffMember, right : StaffMember) : Order.Order {
      Text.compare(left.id, right.id);
    };
  };

  type Department = {
    id : Text;
    name : Text;
    description : Text;
    badgeColor : Text;
    requirements : Text;
    isRecruiting : Bool;
  };

  module Department {
    public func compare(left : Department, right : Department) : Order.Order {
      Text.compare(left.name, right.name);
    };
  };

  type Event = {
    id : Text;
    title : Text;
    description : Text;
    date : Time.Time;
    location : Text;
    eventType : Text;
  };

  module Event {
    public func compare(left : Event, right : Event) : Order.Order {
      Text.compare(left.title, right.title);
    };
  };

  type Rule = {
    title : Text;
    description : Text;
  };

  module Rule {
    public func compare(left : Rule, right : Rule) : Order.Order {
      Text.compare(left.title, right.title);
    };
  };

  type Application = {
    id : Text;
    name : Text;
    discordUsername : Text;
    age : Nat;
    positionApplied : Text;
    reason : Text;
    experience : Text;
    status : { #pending; #approved; #rejected };
  };

  module Application {
    public func compare(left : Application, right : Application) : Order.Order {
      Text.compare(left.name, right.name);
    };
  };

  // Storage
  var staffMemberCounter = 0;
  var departmentCounter = 0;
  var eventCounter = 0;

  let staffMembers = Map.empty<Text, StaffMember>();
  let departments = Map.empty<Text, Department>();
  let events = Map.empty<Text, Event>();
  let rules = List.empty<Rule>();
  let applications = Map.empty<Text, Application>();

  // Staff Member Management (Admin Only)
  public shared ({ caller }) func addStaffMember(name : Text, role : Text, department : Text, avatarUrl : Text, bio : Text) : async Text {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add staff members");
    };
    let id = staffMemberCounter.toText();
    staffMemberCounter += 1;
    let member : StaffMember = {
      id;
      name;
      role;
      department;
      avatarUrl;
      bio;
    };
    staffMembers.add(id, member);
    id;
  };

  public shared ({ caller }) func updateStaffMember(id : Text, name : Text, role : Text, department : Text, avatarUrl : Text, bio : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update staff members");
    };
    switch (staffMembers.get(id)) {
      case (null) { Runtime.trap("Staff member not found") };
      case (?_member) {
        let updatedMember : StaffMember = {
          id;
          name;
          role;
          department;
          avatarUrl;
          bio;
        };
        staffMembers.add(id, updatedMember);
      };
    };
  };

  public shared ({ caller }) func removeStaffMember(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can remove staff members");
    };
    if (not staffMembers.containsKey(id)) {
      Runtime.trap("Staff member not found");
    };
    staffMembers.remove(id);
  };

  // Department Management (Admin Only)
  public shared ({ caller }) func addDepartment(name : Text, description : Text, badgeColor : Text, requirements : Text, isRecruiting : Bool) : async Text {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add departments");
    };
    let id = departmentCounter.toText();
    departmentCounter += 1;
    let department : Department = {
      id;
      name;
      description;
      badgeColor;
      requirements;
      isRecruiting;
    };
    departments.add(id, department);
    id;
  };

  public shared ({ caller }) func updateDepartment(id : Text, name : Text, description : Text, badgeColor : Text, requirements : Text, isRecruiting : Bool) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update departments");
    };
    switch (departments.get(id)) {
      case (null) { Runtime.trap("Department not found") };
      case (?_department) {
        let updatedDepartment : Department = {
          id;
          name;
          description;
          badgeColor;
          requirements;
          isRecruiting;
        };
        departments.add(id, updatedDepartment);
      };
    };
  };

  public shared ({ caller }) func removeDepartment(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can remove departments");
    };
    if (not departments.containsKey(id)) {
      Runtime.trap("Department not found");
    };
    departments.remove(id);
  };

  // Event Management (Admin Only)
  public shared ({ caller }) func addEvent(title : Text, description : Text, date : Time.Time, location : Text, eventType : Text) : async Text {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add events");
    };
    let id = eventCounter.toText();
    eventCounter += 1;
    let event : Event = {
      id;
      title;
      description;
      date;
      location;
      eventType;
    };
    events.add(id, event);
    id;
  };

  public shared ({ caller }) func updateEvent(id : Text, title : Text, description : Text, date : Time.Time, location : Text, eventType : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update events");
    };
    switch (events.get(id)) {
      case (null) { Runtime.trap("Event not found") };
      case (?_event) {
        let updatedEvent : Event = {
          id;
          title;
          description;
          date;
          location;
          eventType;
        };
        events.add(id, updatedEvent);
      };
    };
  };

  public shared ({ caller }) func removeEvent(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can remove events");
    };
    if (not events.containsKey(id)) {
      Runtime.trap("Event not found");
    };
    events.remove(id);
  };

  // Community Guidelines Management (Admin Only)
  public shared ({ caller }) func addRule(title : Text, description : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add rules");
    };
    let rule : Rule = {
      title;
      description;
    };
    rules.add(rule);
  };

  public shared ({ caller }) func updateRule(index : Nat, title : Text, description : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update rules");
    };
    if (index >= rules.size()) {
      Runtime.trap("Invalid rule index");
    };

    let rule : Rule = {
      title;
      description;
    };

    let rulesArray = rules.toArray();
    let updatedArray = Array.tabulate(
      rulesArray.size(),
      func(i) {
        if (i == index) { rule } else { rulesArray[i] };
      },
    );

    rules.clear();
    for (rule in updatedArray.values()) {
      rules.add(rule);
    };
  };

  public shared ({ caller }) func removeRule(index : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can remove rules");
    };
    if (index >= rules.size()) {
      Runtime.trap("Invalid rule index");
    };

    let rulesArray = rules.toArray();
    let filteredArray = Array.tabulate(
      rulesArray.size() - 1,
      func(i) {
        if (i < index) { rulesArray[i] } else { rulesArray[i + 1] };
      },
    );

    rules.clear();
    for (rule in filteredArray.values()) {
      rules.add(rule);
    };
  };

  // Application Submission (Anyone including guests can submit)
  public shared ({ caller }) func submitApplication(name : Text, discordUsername : Text, age : Nat, positionApplied : Text, reason : Text, experience : Text) : async Text {
    let id = applications.size().toText();
    let application : Application = {
      id;
      name;
      discordUsername;
      age;
      positionApplied;
      reason;
      experience;
      status = #pending;
    };
    applications.add(id, application);
    id;
  };

  // Admin: Update Applications
  public shared ({ caller }) func updateApplicationStatus(id : Text, status : { #pending; #approved; #rejected }) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update application status");
    };
    switch (applications.get(id)) {
      case (null) { Runtime.trap("Application not found") };
      case (?application) {
        let updatedApplication : Application = {
          id = application.id;
          name = application.name;
          discordUsername = application.discordUsername;
          age = application.age;
          positionApplied = application.positionApplied;
          reason = application.reason;
          experience = application.experience;
          status;
        };
        applications.add(id, updatedApplication);
      };
    };
  };

  // Public Queries (No auth needed - public information)
  public query ({ caller }) func getAllStaffMembers() : async [StaffMember] {
    staffMembers.values().toArray().sort();
  };

  public query ({ caller }) func getAllDepartments() : async [Department] {
    departments.values().toArray().sort();
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.values().toArray().sort();
  };

  public query ({ caller }) func getAllRules() : async [Rule] {
    rules.toArray().sort();
  };

  // Admin-only queries (contain sensitive personal information)
  public query ({ caller }) func getAllApplications() : async [Application] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all applications");
    };
    let applicationsArray = applications.values().toArray().sort();
    applicationsArray;
  };

  public query ({ caller }) func getApplicationsByStatus(status : { #pending; #approved; #rejected }) : async [Application] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view applications");
    };
    let filteredApps = applications.values().filter(
      func(app) {
        app.status == status;
      }
    ).toArray().sort();
    filteredApps;
  };
};
