# Components

NEXORA's reusable contract is semantic HTML plus CSS classes. Keep business logic and data fetching in the host application.

| Component | Classes / markup | Guidance |
|---|---|---|
| Button | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger` | Meaningful type, disabled state, accessible name |
| Input/select | Native controls | Visible labels and associated validation |
| Checkbox/radio | Native inputs | Associated labels; fieldset/legend for groups |
| Badge | `.badge` | Include text; do not rely on color alone |
| Card | `.card` | Use semantic containers |
| Modal/drawer | Existing markup | Label dialogs; manage Escape and focus |
| Dropdown | Trigger/menu markup | Synchronize `aria-expanded` and `aria-controls` |
| Tabs | Tab markup | Implement selected state and arrow-key behavior |
| Data table | Semantic table | Caption, scoped headers, labelled filters |
| Skeleton | `.skeleton` variants | Hide decorative skeletons from assistive technology |
| Empty/error | `.state--empty`, `.state--error` | Appropriate status/alert semantics |

Every form control needs a visible associated label. Use `aria-describedby` for help and validation text. The showcase is not a blanket guarantee of full WAI-ARIA conformance; validate keyboard and screen-reader behavior in the host application.
