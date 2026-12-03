# Screenshot Gallery

This gallery provides a detailed visual overview of the Boulder Diary application and its implemented features.

## 1. Landing Page

The landing page features an animated introduction and provides shortcuts to relevant application views. It serves as the first point of interaction for users when launching the application.

![LandingPage](ATC_LandingPage.gif)

## 2. Dashboard

The Dashboard provides an overview of the user's climbing activity over the past month. It includes an overview of open projects, a calendar with links to individual training sessions, and a selection of highlights that serve as a celebration of achievements.

![Dashboard](ATC_DashBoard1.PNG)
![Dashboard](ATC_DashBoard2.PNG)
![Dashboard](ATC_DashBoard3.PNG)

Additionally, a visualization displays the highest grades of topped and projected boulders, allowing users to track their recent progress. This visualization also provides a direct link to the ProgressView for more detailed performance analysis.

![Dashboard](ATC_DashBoard4.PNG)

## 3. Session Management

### Session Overview

The SessionView provides quick access to all recorded sessions. Users can edit the name, location, and date of any session, as well as delete existing sessions.

![SessionManagement](ATC_SessionManagement.PNG)

### SessionDetails

The SessionDetailView serves as the central interface for tracking bouldering activities within a session. Users can record new attempts on boulder problems by selecting existing boulders or creating new ones.

![BoulderCreation](ATC_CreatingNewBoulder.PNG)

The application tracks the number of attempts invested in each route, as well as the zones and tops achieved. Additional analysis is handled by the backend, including the classification of a route as an open project or a successful flash (reaching the top on the very first attempt).

![SessionDetails](ATC_SessionDetailView.PNG)

### SessionStats

The SessionStatsView provides a detailed breakdown of an individual session. It offers a quick overview of key metrics and classifies the session into one or multiple session types by assigning corresponding labels.

![SessionStats1](ATC_SessionStats1.PNG)

Furthermore, it displays a chart of successfully topped routes within the session, differentiating them by grade difficulty. The same analysis is provided for routes that have not yet been topped, with an additional element indicating the number of zones reached on these unfinished routes.

![SessionStats2](ATC_SessionStats2.PNG)

The SessionStatsView also provides insights into the session, highlighting the most efficient send and the most challenging project. If the session has resulted in a new Dashboard highlight, this achievement is also displayed.

![SessionStats3](ATC_SessionStats3.PNG)
![SessionStats4](ATC_SessionStats4.PNG)

If sufficient data from previous sessions is available, the current session is compared with earlier sessions to identify performance trends.

Finally, the view includes a dedicated section where users can add personal comments, which are saved for future reference.

![SessionStats5](ATC_SessionStats5.PNG)

## 4. BoulderView

The BoulderView serves as a gallery of all boulder problems created by the user. It displays their attributes, the user's effort invested in each problem (attempts, reached zones, and achieved tops), as well as the achievements obtained (zone, top, and flash).

Boulders are arranged chronologically according to their creation date. To find specific boulders or filter by certain attributes, users can utilize the filtering functionality provided by the search bar.

![BoulderView1](ATC_BoulderView1.PNG)
![BoulderView2](ATC_BoulderView2.PNG)
![BoulderView3](ATC_BoulderView3.PNG)
![BoulderView4](ATC_BoulderView4.PNG)

## 5. ProgressView

The ProgressView provides a comprehensive set of graphs, statistics, and analysis tools to visualize the user's climbing progress.

It opens with a selection of general performance metrics similar to those presented in the SessionStatsView, but without a date restriction. Additionally, it includes a graph displaying highest grades achieved over time, featuring an adjustable date range, as well as a grade distribution chart without a date restriction.

![ProgressView1](ATC_ProgressView.PNG)
![ProgressView2](ATC_ProgressView2.PNG)

For a more detailed analysis, the view offers an advanced grade distribution tool that provides a deeper breakdown of the user's performance.

![ProgressView3](ATC_ProgressView3.PNG)
![ProgressView4](ATC_ProgressView4.PNG)
![ProgressView5](ATC_ProgressView5.PNG)

Another in-depth graph analyzes performance not only by grade but also by the other boulder attributes. This allows users to identify trends in their training that might otherwise go unnoticed.

![ProgressView6](ATC_ProgressView6.PNG)

The collected data is also used to calculate individual strengths and weaknesses. A key aspect of this approach is that the user's performance data serves as the basis for evaluating their strong and weak points in relation to their own climbing history. This provides a personalized analysis tailored to the individual user's performance.

Finally, the ProgressView includes a filtering tool that allows users to search for specific combinations of boulder attributes and analyze their performance across different types of climbing problems.

![ProgressView7](ATC_ProgressView7.PNG)
