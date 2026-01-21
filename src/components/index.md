---
layout: base.njk
title: Components
---

{% from "examples/_example.njk" import example %}

# Components

On this page:

- Buttons

## Buttons

Buttons are convenient tools when you need more traditional actions. Use a button to help users perform an action, such as to submit a form or dynamically add, remove, show or hide something on a page using Javascript.

A hyperlink can be styled to look like a button. Use a link styled as a button when it’s a link that needs to be more visually prominent than a standard link, like a primary call to action.

{{ example({ group: "components", example: "buttons", html: true, open: true, size: "m", loading: "eager" }) }}