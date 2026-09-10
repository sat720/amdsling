# NutriGen - AI-Powered Dietary Assistant

## Vertical Chosen
Smart solution that helps individuals make better food choices and build healthier eating habits by leveraging contextual inputs and user behavior.

## Approach and Logic
NutriGen uses the Google Gemini AI (2.5 Flash) via a Node.js Express backend. The human interface allows users to input their physiological context (age, weight targets) and lifestyle boundaries (dietary restrictions). This context strongly influences the GenAI constraints through a dynamically injected system instruction set, guaranteeing all future advice is compliant with the individual’s physical reality.

It enables highly logical, context-aware decision making for daily dietary choices, preventing generic web-lookup health habits that do not apply to the user's direct body weight.

## Features
- **Dynamic Context Engine**: Live adjust parameters; the AI Assistant immediately understands and tailors advice accordingly.
- **Gemini API Service Integration**: Uses state-of-the-art zero-shot capabilities to predict optimal meal patterns.
- **Aesthetic First UI**: Includes smooth micro-animations and a glassmorphism design that ensures accessibility and visually reinforces "clean eating".
- **Docker Cloud Run Ready**: Built-in Dockerfile allows for 0-config deployments onto serverless architecture.

## Getting Started

1. Install Node.js Dependencies:
```bash
npm install
```

2. Start the Backend & Frontend File Server:
```bash
npm start
```

3. Open `http://localhost:8080` in your browser.
4. Set your settings and enter your Gemini API Key in the left pane to initialize NutriGen.

## Assumptions
- Code meets repository constraints (< 1 MB size). It utilizes pure Vanilla JS / CSS without large uncompiled CSS libraries.
- The user handles API key management on the client side since this is aimed at rapid hackathon deployment.






STEP 1: CLONE THE PROJECT
The SET-9 repository is:


https://github.com/archanareddyse/Lab-Internal-1-simp-cal.git
Go to the location where you want your project.

For example:

Bash

cd Desktop
Then:

Bash

git clone https://github.com/archanareddyse/Lab-Internal-1-simp-cal.git
You'll get something like:


Cloning into 'Lab-Internal-1-simp-cal'...
Wait until you see the cloning complete.

STEP 2: ENTER THE PROJECT
Now:

Bash

cd Lab-Internal-1-simp-cal
Your terminal is now inside the project.

Check what's there:

Bash

dir
On Linux:

Bash

ls
You should look for:


pom.xml
src
The important thing is:


pom.xml
Because this tells us:

"This is a Maven project."

STEP 3: CHECK THE MAVEN PROJECT STRUCTURE
Run:

Bash

dir
You may see something like:


pom.xml
src
Then:

Bash

tree
You are looking for the Maven structure.

For a Maven web application, conceptually:


Lab-Internal-1-simp-cal
│
├── pom.xml
│
└── src
    │
    ├── main
    │   │
    │   ├── java
    │   │
    │   ├── resources
    │   │
    │   └── webapp
    │       │
    │       └── WEB-INF
    │
    └── test
        │
        └── java
The exact files in the downloaded repository may differ. Don't create missing folders just because this diagram shows them. First inspect what the actual repository contains.

STEP 4: NOW IMPORT IT INTO ECLIPSE
This is important.

You already cloned the project.

Therefore, DO NOT create a new Maven project using the Maven archetype.

You already have the project.

Open:

Eclipse

Then:


File
   ↓
Import
   ↓
Maven
   ↓
Existing Maven Projects
   ↓
Next
You will get a screen asking for:


Root Directory
Click:

Browse

Select:


Desktop
   └── Lab-Internal-1-simp-cal
Eclipse should automatically detect:


pom.xml
You should see the project listed.

Click:

Finish

STEP 5: WAIT FOR ECLIPSE
This part is important for a beginner.

After importing, Eclipse may take some time.

You may see things like:


Updating Maven project
Building workspace
Downloading dependencies
Don't panic.

Maven may download dependencies from the internet.

Wait until Eclipse finishes.

STEP 6: LOOK AT THE PROJECT
In Eclipse's Package Explorer, expand:


Lab-Internal-1-simp-cal
You should see something along the lines of:


Lab-Internal-1-simp-cal
│
├── src/main/java
├── src/main/resources
├── src/main/webapp
├── src/test/java
├── JRE System Library
├── Maven Dependencies
└── pom.xml
Again, your exact repository structure may differ.

STEP 7: OPEN pom.xml
Double-click:


pom.xml
Now don't immediately change anything.

First inspect it.

You want to identify:

1. Group ID
Example:

XML

<groupId>...</groupId>
2. Artifact ID
XML

<artifactId>...</artifactId>
3. Version
XML

<version>...</version>
4. Packaging
Look for:

XML

<packaging>war</packaging>
For the SET-9 web application question, the expected packaging is:

XML

<packaging>war</packaging>
The paper specifically asks the packaging value, Maven web project structure, build command, and generated WAR location. 
CSM-C-SET-9


STEP 8: BEFORE DOING ANYTHING ELSE, BUILD THE PROJECT ONCE
This is a very useful exam habit.

Go back to Command Prompt.

You should still be inside:


Lab-Internal-1-simp-cal
Run:

Bash

mvn clean install
This is directly relevant to SET-9 Question 3. 
CSM-C-SET-9


Maven will go through roughly:


clean
  ↓
compile
  ↓
test-compile
  ↓
test
  ↓
package
  ↓
install
If everything succeeds, you'll eventually see:


BUILD SUCCESS
STEP 9: CHECK target
After successful build, look inside:


target
You can run:

Bash

dir target
You may see things such as:


classes
test-classes
surefire-reports
Lab-Internal-1-simp-cal-....war
The exact WAR filename depends on the project's artifact ID and version.

This is important because Q1 asks where the generated WAR is located.

Answer:


target/
For example:


target/Lab-Internal-1-simp-cal-0.0.1-SNAPSHOT.war
STEP 10: NOW WE ARE READY FOR THE ACTUAL QUESTIONS
At this point, we have done the common setup.

Now I would proceed through the paper in the order that makes practical sense.

PART I — MAVEN
Q1 — Maven Web Application and WAR Deployment
You already have the project.

First verify:

XML

<packaging>war</packaging>
Then understand the expected structure:


src/
├── main/
│   ├── java/
│   ├── resources/
│   └── webapp/
│       └── WEB-INF/
└── test/
    └── java/

pom.xml
target/
Then the build command:

Bash

mvn package
This generates the WAR.

Check:

Bash

dir target
Result:


target/
   └── project-name.war
That's Q1.

Q2 — Servlet API + JSTL
Now go back to:


pom.xml
Find the dependencies section:

XML

<dependencies>
    ...
</dependencies>
You need the Servlet API dependency and JSTL dependency.

Most importantly, understand this:

XML

<scope>provided</scope>
for Servlet API.

Why?

Because:


Your application
      ↓
uses Servlet API
      ↓
Tomcat provides Servlet API
      ↓
therefore Maven does not need to package it inside your WAR
That's what the question is testing. 
CSM-C-SET-9


Q3 — Maven Build Output
Now execute:

Bash

mvn clean install
You've already done this in the setup, so you don't need to unnecessarily repeat it unless the examiner expects the command execution.

Know exactly what happened:


mvn
 │
 ├── clean
 │     └── deletes target/
 │
 └── install
       ├── compile
       ├── test
       ├── package
       └── installs artifact into .m2
Then the question asks how to skip tests.

Use:

Bash

mvn clean install -DskipTests
That's directly specified by the paper. 
CSM-C-SET-9


Q4 — Custom JAR
Now suppose the examiner gives you:


library-utils.jar
and:


bug-fix.patch
The JAR isn't available from Maven Central.

First install the JAR into your local Maven repository.

Run this from the appropriate directory:

Bash

mvn install:install-file -Dfile=library-utils.jar -DgroupId=com.example -DartifactId=library-utils -Dversion=1.0 -Dpackaging=jar
Then add:

XML

<dependency>
    <groupId>com.example</groupId>
    <artifactId>library-utils</artifactId>
    <version>1.0</version>
</dependency>
Then verify:

Bash

mvn dependency:tree
You should find:


com.example:library-utils:jar:1.0
The SET-9 question specifically asks for installing the custom JAR, declaring it as a dependency, and confirming it through the dependency tree/classpath. 
CSM-C-SET-9


The patch is a separate thing: it represents source-code changes that need to be applied before rebuilding.

THEN PART II — GIT
Now we move to Git operations.

And this is why cloning at the beginning was the correct choice.

We are already inside:


Lab-Internal-1-simp-cal
First:

Bash

git status
Q1: Check branches
Bash

git branch
Shows local branches.

Then:

Bash

git branch -a
Shows:


local branches
+
remote branches
Q2: Create feature/payment
First make sure you're starting from latest main:

Bash

git switch main
Then:

Bash

git pull
Then create and switch:

Bash

git switch -c feature/payment
Verify:

Bash

git branch
You should see:


* feature/payment
  main
The * means:

You are currently working on feature/payment.

Q3: Modify two files
Edit the required two files.

Then:

Bash

git status
This tells you which files changed.

Then:

Bash

git diff
This tells you exactly what changed inside those files.

Q4: Stage only one file
Suppose:


file1.java
file2.java
changed.

You only want:


file1.java
staged.

Do:

Bash

git add file1.java
Then:

Bash

git status
You should see:


Changes to be committed:
    file1.java

Changes not staged for commit:
    file2.java
Q5: Unstage it
You don't want to commit it yet.

Use:

Bash

git restore --staged file1.java
Then:

Bash

git status
The file remains modified.

It is NOT deleted.

That's the important distinction.

Q6: Stage everything and commit
Bash

git add .
Check:

Bash

git status
Then:

Bash

git commit -m "Add payment functionality"
Check latest commit:

Bash

git show --stat HEAD
or:

Bash

git log -1
Q7: Mistake in the latest commit
Suppose you just committed something incorrectly and want to correct/combine it.

You can use:

Bash

git commit --amend
For example:

Bash

git add .
git commit --amend
This modifies the previous commit instead of creating another separate commit.

Q8: STASH
Suppose you're working on:


feature/payment
and have unfinished changes.

You don't want to commit them yet.

Use:

Bash

git stash
Check stashes:

Bash

git stash list
Then switch:

Bash

git switch main
Do whatever work is required.

Return:

Bash

git switch feature/payment
Restore your work:

Bash

git stash pop
Q9: Rename branch
Current:


feature/payment
Rename to:


feature/online-payment
Use:

Bash

git branch -m feature/online-payment
Push the renamed branch and set upstream:

Bash

git push -u origin feature/online-payment
Delete the old remote branch:

Bash

git push origin --delete feature/payment
Q10: Tag
Create:

Bash

git tag v1.0
Push it:

Bash

git push origin v1.0
Verify:

Bash

git tag
That's the Git portion of the SET-9 workflow. 
CSM-C-SET-9


FINALLY PART III — DOCKER
Now we have a Maven project and Git work done.

The paper then moves to containerization. 
CSM-C-SET-9


First:

Bash

docker --version
Docker Q1: Clone project
Technically we've already cloned it at the beginning.

So verify:

Bash

dir
and:

Bash

dir pom.xml
Then verify Maven structure.

Docker Q2: Create Dockerfile
Create a file called:


Dockerfile
No .txt extension.

The basic idea from the paper is:


Maven/Java image
      ↓
copy project
      ↓
Maven build
      ↓
WAR generated
      ↓
copy WAR to Tomcat
      ↓
start Tomcat
A suitable Dockerfile pattern for a Maven web application is:

dockerfile

FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

COPY . .

RUN mvn clean package -DskipTests

FROM tomcat:10-jdk17

COPY --from=build /app/target/*.war /usr/local/tomcat/webapps/

EXPOSE 8080

CMD ["catalina.sh", "run"]
Important: the exact Tomcat version and WAR compatibility must match the project's Servlet/JSP API. The exam paper itself specifies the required Dockerfile stages, but the extracted paper does not specify one exact base-image tag. So don't treat the above tag as a paper-given value. 
CSM-C-SET-9


Docker Q3: Build image
From the directory containing the Dockerfile:

Bash

docker build -t library-management:latest .
Then:

Bash

docker images
Look for:


library-management
latest
Docker Q4: Ubuntu container
Pull Ubuntu:

Bash

docker pull ubuntu
Run it:

Bash

docker run -dit --name labinternal-1 ubuntu
Check:

Bash

docker ps
You should see:


labinternal-1
Docker Q5: Enter Ubuntu
Bash

docker exec -it labinternal-1 bash
Now you're inside the Ubuntu container.

You can tell because your prompt changes.

Run:

Bash

apt update
Then:

Bash

apt install -y git nano
Check Git:

Bash

git --version
Check Nano:

Bash

nano --version
The paper specifically asks for entering the Ubuntu container, updating packages, installing Git and Nano, and verifying their versions. 
CSM-C-SET-9


Docker Q6: Docker Hub
Exit the Ubuntu container if necessary:

Bash

exit
Log into Docker:

Bash

docker login
Then tag your image.

For example, if your Docker Hub username is:


myusername
then:

Bash

docker tag library-management:latest myusername/library-management:latest
Push:

Bash

docker push myusername/library-management:latest
Then verify the repository on Docker Hub.

The SET-9 paper asks you to tag and push the custom image and verify the public repository. 
CSM-C-SET-9


⭐ So the actual exam order I recommend
Don't think:


Q1 → Q2 → Q3 → Q4 → suddenly clone
Think:


START
  ↓
CHECK TOOLS
  ↓
CLONE GITHUB REPOSITORY
  ↓
ENTER PROJECT DIRECTORY
  ↓
CHECK pom.xml
  ↓
IMPORT EXISTING MAVEN PROJECT INTO ECLIPSE
  ↓
BUILD/VERIFY MAVEN PROJECT
  ↓
PART I
  ├── Q1 WAR
  ├── Q2 Servlet/JSTL
  ├── Q3 clean/install/skip tests
  └── Q4 custom JAR
  ↓
PART II
  ├── branches
  ├── feature/payment
  ├── modify files
  ├── stage
  ├── unstage
  ├── commit
  ├── amend
  ├── stash
  ├── rename branch
  └── tag
  ↓
PART III
  ├── Dockerfile
  ├── docker build
  ├── Ubuntu container
  ├── Git + Nano
  └── Docker Hub push
  ↓
FINISH
That is the way I would actually sit and attempt the paper.

And from here, we can go much slower, starting literally at “I entered the lab, opened Command Prompt, what exactly do I type first?”, including what each command means, what you should see, what to do if an error appears, and exactly what you should write in the answer sheet.
