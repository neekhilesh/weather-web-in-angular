# TODO List for Samachar Page Implementation

- [x] Update samachar.html: Replace with simple HTML structure using cards for static news (e.g., floods, tsunami). No Angular directives or API calls.
- [x] Update samachar.ts: Remove HttpClient imports, API logic, and related methods. Keep it as a simple component.
- [x] Update app.routes.ts: Add a route for the samachar component (e.g., path: 'samachar', component: SamacharComponent).
- [x] Update app.component.html: Add <router-outlet> for routing. Change the samachar button to use routerLink for navigation to '/samachar'. Remove the conditional embedding of <app-samachar>.
- [x] Update app.component.ts: Import RouterModule for routerLink support. Remove SamacharComponent import since it's now routed.
- [x] Create weather component and move weather logic there.
- [x] Add navigation between weather and samachar pages.
