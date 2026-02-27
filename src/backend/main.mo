import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";



actor {
  type VideoProgress = {
    unlocked : Bool;
    progress : Nat;
    completed : Bool;
  };

  type UserProgress = {
    video1 : VideoProgress;
    video2 : VideoProgress;
    video3 : VideoProgress;
    video4 : VideoProgress;
  };

  let userProgresses = Map.empty<Principal, UserProgress>();

  let passwords : [Text] = [
    "DC5486",
    "DC58859",
    "DC2947",
    "DC7826",
  ];

  func getDefaultUserProgress() : UserProgress {
    {
      video1 = { unlocked = true; progress = 0; completed = false };
      video2 = { unlocked = false; progress = 0; completed = false };
      video3 = { unlocked = false; progress = 0; completed = false };
      video4 = { unlocked = false; progress = 0; completed = false };
    };
  };

  public query ({ caller }) func getUserProgress() : async UserProgress {
    switch (userProgresses.get(caller)) {
      case (null) { getDefaultUserProgress() };
      case (?progress) { progress };
    };
  };

  public query ({ caller }) func verifyPassword(videoId : Nat, password : Text) : async Bool {
    if (videoId < 1 or videoId > 4) { return false };
    passwords[videoId - 1] == password;
  };

  public shared ({ caller }) func unlockVideo(videoId : Nat) : async () {
    if (videoId < 1 or videoId > 4) { Runtime.trap("Invalid video id") };
    let currentProgress = getOrInitUserProgress(caller);
    let updatedProgress = updateVideoUnlocked(currentProgress, videoId);
    userProgresses.add(caller, updatedProgress);
  };

  func getOrInitUserProgress(caller : Principal) : UserProgress {
    switch (userProgresses.get(caller)) {
      case (null) { getDefaultUserProgress() };
      case (?progress) { progress };
    };
  };

  func updateVideoUnlocked(progress : UserProgress, videoId : Nat) : UserProgress {
    switch (videoId) {
      case (1) { { progress with video1 = { progress.video1 with unlocked = true } } };
      case (2) { { progress with video2 = { progress.video2 with unlocked = true } } };
      case (3) { { progress with video3 = { progress.video3 with unlocked = true } } };
      case (4) { { progress with video4 = { progress.video4 with unlocked = true } } };
      case (_) { progress };
    };
  };

  public shared ({ caller }) func updateProgress(videoId : Nat, progress : Nat) : async () {
    if (videoId < 1 or videoId > 4) { Runtime.trap("Invalid video id") };
    if (progress > 100) { Runtime.trap("Progress can't be higher than 100") };

    let currentProgress = getOrInitUserProgress(caller);
    let updatedProgress = updateVideoProgress(currentProgress, videoId, progress);
    userProgresses.add(caller, updatedProgress);
  };

  func updateVideoProgress(progress : UserProgress, videoId : Nat, newProgress : Nat) : UserProgress {
    switch (videoId) {
      case (1) { { progress with video1 = { progress.video1 with progress = newProgress } } };
      case (2) { { progress with video2 = { progress.video2 with progress = newProgress } } };
      case (3) { { progress with video3 = { progress.video3 with progress = newProgress } } };
      case (4) { { progress with video4 = { progress.video4 with progress = newProgress } } };
      case (_) { progress };
    };
  };

  public shared ({ caller }) func markVideoComplete(videoId : Nat) : async () {
    if (videoId < 1 or videoId > 4) { Runtime.trap("Invalid video id") };
    let currentProgress = getOrInitUserProgress(caller);
    let updatedProgress = setVideoCompleted(currentProgress, videoId);
    userProgresses.add(caller, updatedProgress);
  };

  func setVideoCompleted(progress : UserProgress, videoId : Nat) : UserProgress {
    switch (videoId) {
      case (1) { { progress with video1 = { progress.video1 with completed = true } } };
      case (2) { { progress with video2 = { progress.video2 with completed = true } } };
      case (3) { { progress with video3 = { progress.video3 with completed = true } } };
      case (4) { { progress with video4 = { progress.video4 with completed = true } } };
      case (_) { progress };
    };
  };

  public query ({ caller }) func isVideoCompleted(videoId : Nat) : async Bool {
    if (videoId < 1 or videoId > 4) { return false };
    let currentProgress = getOrInitUserProgress(caller);
    switch (videoId) {
      case (1) { currentProgress.video1.completed };
      case (2) { currentProgress.video2.completed };
      case (3) { currentProgress.video3.completed };
      case (4) { currentProgress.video4.completed };
      case (_) { false };
    };
  };
};
