# Project 3: Design Journey

**For each milestone, complete only the sections that are labeled with that milestone.** Refine all sections before the final submission.

You are graded on your design process. If you later need to update your plan, **do not delete the original plan, leave it in place and append your new plan _below_ the original.** Then explain why you are changing your plan. Any time you update your plan, you're documenting your design process!

**Replace ALL _TODOs_ with your work.** (There should be no TODOs in the final submission.)

Be clear and concise in your writing. Bullets points are encouraged.

Place all design journey images inside the "design-plan" folder and then link them in Markdown so that they are visible in Markdown Preview.

**Everything, including images, must be visible in _Markdown: Open Preview_.** If it's not visible in the Markdown preview, then we can't grade it. We also can't give you partial credit either. **Please make sure your design journey should is easy to read for the grader;** in Markdown preview the question _and_ answer should have a blank line between them.


## Existing Project (Milestone 1)

**Tell us about the project you'll be using for Project 3.**

### Project (Milestone 1)
> Which project will you add interactivity to enhance the site's functionality?

Project 2


### Audience (Milestone 1)
> Briefly explain your site's audience. (1-2 sentences)
> Be specific and justify why this audience is a **cohesive** group.

My intended audience for this audience is residents nearby the Ithaca downtown area, more specifically less than a 45 minute drive away from Applefest. This includes but is not limited to college students that live in Ithaca (Cornell and Ithaca College and local Ithaca residents or families that live nearbyI. This intended audience is built on the idea that they have a background of the Ithaca area pertaining to transportation and the downtown Ithaca area. This group may have heard of the Ithaca commons and may have heard about Applefest before.


### Audience's Goals (Milestone 1)
> List the audience's goals that you identified in Project 1 or 2.
> Simply list each goal. No need to include the "Design Ideas and Choices", etc.
> You may adjust the goals if necessary.

- Goal 1: Transportation to Applefest
- Goal 2: Make the date and times of Applefest accessible
- Goal 3: Explore food options at Applefest


## Interactivity Design (Milestone 1)

### Modal Interactivity Brainstorm (Milestone 1)
> Using the audience goals you identified, brainstorm possible options for **modal** interactivity to enhance the functionality of the site while also assisting the audience with their goals.
> Briefly explain each idea and provide a brief rationale for how the interactivity enhances the site's functionality for the audience. (1 sentence)
> Note: You may find it easier to sketch for brainstorming. That's fine too. Do whatever you need to do to explore your ideas.

- Have the Applefest map enlarged to wide screen when clicked on. This would enhance functionality by making the map easier to view since some parts of the map are hard to read.
- Allow users to click on images in the photo gallery and have them enlarged. This would serve to help them explore the food options at Applefest.
- Have the sidebar enlarged when the user clicks on the date and time of apple fest. This would make the information more accessible.


### Interactivity Design Ideation (Milestone 1)
> Explore the possible design solutions for the interactivity.
> Sketch at least two iterations of the modal and at least two iterations of the hamburger menu interactivity.
> Annotate each sketch explaining what happens when a user takes an action. (e.g. When user clicks this, something else appears.)

1. Modal Ideation #1 ![Image](modal1.jpeg)
2. Modal Ideation #2 ![Image](modal2.jpeg)
3. Hamubrger menu ideation #1 and #2 ![Image](hamburg12.jpeg)


### Final Interactivity Design Sketches (Milestone 1)
> Create _polished_ sketch(es) (it's still a sketch, but with a little more care taken to communicate ideas clearly to the graders) to plan your interactivity.
> **Sketch out the entire page where your interactivity will go.**
> Include your interactivity to the sketch(es).
> Add annotations to explain what happens when the user takes an action.
> Include as many sketches as necessary to communicate your design (ask yourself, could another 1300 take these sketches an implement my design?)

**Modal design sketches:**

![Image](designmodal.jpeg)

**Hamburger drop-down navigation menu design sketches:**

![Image](finalhamburg.jpeg)
![Image](finalhumburg1.jpeg)

### Interactivity Rationale (Milestone 1)
> Describe the purpose of your proposed interactivity.
> Provide a brief rationale explaining how your proposed interactivity addresses the goals of your site's audience.
> This should be about a paragraph. (2-4 sentences)

I chose to add modal interactivity to the map of applefest in my parking and directions page. When the user clicks on the image of the applefest map, an enlarged version should appear. I did this because there are parts of text on the map that are hard to view and enlarging it would make it easier to see. For the hamburger menu, I chose to have the hamburger menu on the right and logo on the left. This menu would make the bar less crowded so visitors looking for important information like date and time can find it faster in a narrow design.


## Interactivity Implementation Plan (Milestone 1)

### Interactivity Planning Sketches (Milestone 1)
> Produce planning sketches that include all the details another 1300 student would need to implement your interactivity design.
> Your planning sketches should include _all_ HTML elements needed for the interactivity; _annotations_ for the element types, their unique IDs, and CSS classes; and lastly the initial CSS classes.

**Modal planning sketches:**

![Image](planmodal.jpeg)
![Image](planmodal1.jpeg)

**Hamburger drop-down navigation menu planning sketches:**

![Image](hamplan.jpeg)
![Image](hamplan1.jpeg)


### Interactivity Pseudocode Plan (Milestone 1)
> Write your interactivity pseudocode plan here.
> Pseudocode is not JavaScript. Do not put JavaScript code here.

**Modal pseudocode:**

Open the modal:

```
When #pressed is clicked:
remove .hidden to #largemap
add .opaque to #seethrough
```

Close the modal:

```
When #close is clicked:
add .hidden to #largemap
remove .opaque to #seethrough
```

**Hamburger menu pseudocode:**

Pseudocode to show/hide (toggle) the navigation menu (narrow screens):

```
Add .hidden to #xbutton
Add .hidden to #menu

When #bar is clicked:
Remove .hidden from #menurow

When #xbutton is clicked:
Add .hidden to #menu
Remove .hidden from #bar
```

Pseudocode to hide the hamburger button and show the navigation bar when the window is resized too wide:

```
If window width > 700:
Add .hidden to #bar
Add .hidden to #close
Remove .hidden from #menurow
```

Pseudocode to show the hamburger button and hide the navigation menu when the window is resized too narrow:

```
Window resize function
If window width < 700:
Remove .hidden from #bar
Add .hidden to #menurow

If window size > 700:
Add .hidden to #bar
Add .hidden to #close
Remove .hidden from #menurow
```


## Grading (Final Submission)

### Interactivity Usability Justification (Final Submission)
> Explain how your design effectively uses affordances, visibility, feedback, and familiarity.
> Write a paragraph (3-5 sentences)

My design utilizes affordances incorporating the hover feature over links so that the user knows to click on a button/link. Additionally, the incorporation of buttons themselves afford the user to click on it. In terms of visibility, I have made my hamburger menu and close buttons white to contrast the navbar color and make it more visible to the user. Additionally the words close next to the close button on the modal and hamburger menu make it visible for the user to locate. I believe that my website provides good feedback for the user because when the user resizes the browser, a hamburger menu appears to direct the user to click it. When they do, the hamburger menu turns into a close button in order to signify to the user that they have successfully opened the menu. The same applies to the modal, as the close button appears. Finally, I chose unicode characters that resemble common hamburger menus found on other websites and close buttons as those are familiar to users who see similar buttons when browsing other websites.


### Tell Us What to Grade (Final Submission)
> We aren't re-grading your Project 1 or 2.
> We are only grading the interactivity you added.
> Tell us where (what pages) we can find your interactivity and how to use it.
> **We will only grade what you list here;** if it's not listed, we won't grade it.

1. Modal- Parking and Directions page. Click on the map to enlarge it and the clsoe button to close it
2. Hamburger Menu- Click on any page and resize it to smaller than 700px so the hamburger menu appears


### Collaborators (Final Submission)
> List any persons you collaborated with on this project.

Myself


### Reference Resources (Final Submission)
> Please cite any external resources you referenced in the creation of your project.
> (i.e. W3Schools, StackOverflow, Mozilla, etc.)

StackOverflow for the unicode characters hamburger bar and close button
Mozilla for Javascript help


### Self-Reflection (Final Submission)
> This was the first project in this class where you coded some JavaScript. What did you learn from this experience?

I learned how to make a website interactive for visitors of my website. I learned how to code in interactive elements, especially the different states of interactivity. For example when each button is clicked the website enters different states and how to ensure that each click affects the correct parts of the website was important to learn. I felt as though I learned the importance of planning out the pseudocode before working as it really kept me on track for the actual code.

> Take some time here to reflect on how much you've learned since you started this class. It's often easy to ignore our own progress. Take a moment and think about your accomplishments in this class. Hopefully you'll recognize that you've accomplished a lot and that you should be very proud of those accomplishments!

I feel as though I have picked up a lot of frontend experience since I have taken this class. I would definitely be able to code up my own website from scratch and it has given me the proper skills I need to build a portfolio. I feel accomplished especially after trial and error with javascript and making it work out in the end. Overall I feel satisfied with how much I have learned from these project based assignments.
