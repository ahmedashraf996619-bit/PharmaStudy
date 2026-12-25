# Bug and issue log

| Issue observed | Action taken | Outcome |
| --- | --- | --- |
| The first browser run checked the library immediately after the URL hash changed, before the view rendered. | Updated the test to wait for the active navigation state. | The following run passed the library search and filter group. |
| The first mobile test observed the menu before the hash-change handler closed it. | Closed the mobile menu on navigation click and waited for the library view in the test. | The following run passed the mobile navigation and layout group. |
| The mobile header did not show the project name in the first screenshot. | Added a compact PharmaStudy label and current-page indicator for narrow screens. | The updated mobile screenshot was inspected and the responsive test passed. |

These entries describe observed development issues. They do not establish that every browser or device has been tested.
