# RTL UI Reference

## True RTL

RTL is not just `direction: rtl`. You must rethink the reading order, element positioning, motion direction, icon direction, and mixed text fields.

## Web Layout

- Ensure the visual hierarchy flows from right to left for Arabic content.
- Do not mirror logos or images that hold meaning.
- Use logical spacing tokens like `inline-start`/`inline-end`.
- Review tables and charts to ensure number readability is not harmed.

## Forms

Labels and input alignment should be Arabic (right-aligned). Mixed fields like email and phone numbers might need `dir="ltr"` within an RTL interface. Error messages should be short and clear.

## Mixed Content

Test English names inside Arabic sentences, links, SAR prices, and dates. Use Unicode BiDi isolation when necessary.

## Mobile

Back/forward icons and swipe directions must follow the Arabic user's expectations. Do not forget touch targets, safe areas, and bottom navigation order.
