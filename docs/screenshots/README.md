
# Screenshot Gallery

This gallery provides a detailed visual overview of the Boulder Diary application and its implemented features.


## 1. Landing Page
Gif of the landing page animation. The Landing page offers shortcuts to relevante pages and is the first thing any user sees.


![LandingPage](MY_LANDINGPAGE_GIF_HERE)

## 2. Dashboard

Overview of the main dashboard and the user's climbing activity within the last month. It also offers an overview of open projects, a calendar that links to training days, a selection of highlights that act like achievements and a graphic that visualises the highest grades of topped/project boulders in order to track recent progress, which also links to the ProgressView.

![Dashboard](ATC_DashBoard1.PNG)
![Dashboard](ATC_DashBoard2.PNG)
![Dashboard](ATC_DashBoard3.PNG)
![Dashboard](ATC_DashBoard4.PNG)

## 3. Session Management

### Session Overview
The SessionView offers quick access to all recorded Sessions. You can also edit the name,location and date of any session or delete them. 

![SessionManagement](ATC_SessionManagement.PNG)

### SessionDetails
The SessionDetailView acts as the main site to track boulder activities within a session. You can add new Attempts on boulder routes by choosing existing boulders or creating new ones. You can also track the number of tries invested into a route and track your reached tops and zones. Further analysis for attempts is taken care of by the backend, such as the classification of a route as an open project or a succesful flash(reached the top on the very first trie).

![SessionDetails](ATC_SessionDetailView.PNG)
![BoulderCreation](ATC_CreatingNewBoulder.PNG)

### SessionStats
The SessionStatsView acts as a breakdown of a singular session. It offers a quick overview of metrics and classifies the session into one or multiple session types, by adding a label to it. Furthermore it shows a diagram of the successfully topped out routes within this session and differenciates them by grade difficulty. It also does the same for routes that haven't been topped in this session with an added element that describes the ammount of Zones that have been reached for non topped routes. SessionStats also offer Insights about the session. The most efficient Send and the most difficult Project are listed here. In case that a new Dashboard highlight has been created by this session, it also gets mentioned. If enough prior sessions exist, this session one will be compared to the prior sessions to identify trends. The site also offers a section, where users can add personal comments that will be saved. 

![SessionStats1](ATC_SessionStats1.PNG)
![SessionStats2](ATC_SessionStats2.PNG)
![SessionStats3](ATC_SessionStats3.PNG)
![SessionStats4](ATC_SessionStats4.PNG)
![SessionStats5](ATC_SessionStats5.PNG)

## 4. BoulderView
The BoulderView acts like a gallery for all the boulders that a user has created. It shows their attribute, the user effort on them (Tries/reached Zones/reached Tops), and his achievements (Zone/Top/Flash). Boulders are arranged by their order of creation. In case a User wants to search for specific boulders or attributes he can use the filter function of the search bar.  

![BoulderView1](ATC_BoulderView1.PNG)
![BoulderView2](ATC_BoulderView2.PNG)
![BoulderView3](ATC_BoulderView3.PNG)
![BoulderView4](ATC_BoulderView4.PNG)

## 5. ProgressView

Graphs, Statistics and Tool to show the progress that a User is making. The ProgressView opens with some generic Metrics similar to the SessionStat Metrics, but without a Date limiter. It also has a graph to show the peaks over time, but this time with an adjustable date limiter. It shows a graph for the Grade Distribution, without a date limiter. It also offers a more sophisticated Grade distribution tool for a deeper breakdown of once performance. A second in depth graph analyzes the performance not only by Grade, but also by the other attributes. this can be used to identify trends within once training that otherwise may be overlooked. The Data is also used to calculate Strengths and weaknesses of an user, with the caviate that his own provided performance Data is being used to set his strong and weak points into relation. This in term provides a personilised user experience. This View also offers a filtering tool, to search for specific combinations of attributes and to engage with once own performance on different types of climbing problems.


![ProgressView1](ATC_ProgressView1.PNG)
![ProgressView2](ATC_ProgressView2.PNG)
![ProgressView3](ATC_ProgressView3.PNG)
![ProgressView4](ATC_ProgressView4.PNG)
![ProgressView5](ATC_ProgressView5.PNG)
![ProgressView6](ATC_ProgressView6.PNG)
![ProgressView7](ATC_ProgressView7.PNG)