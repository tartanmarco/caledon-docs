---
layout: base.njk
title: Layout
---

# Layout

On this page:

- Variables
- Container
- Default Grid
- Responsive

## Variables

The following default variables are available to be overruled if required:

<pre class="language-css"><code class="language-css">root: {
    --wrapper-max-width: 1152px;
    --grid-columns: 12;
    --grid-gutter: 1rem;
    --grid-min-item-size: 16rem;
}
</code></pre>

{% from "examples/_example.njk" import example %}

## Container

{{ example({ group: "layout", example: "container", html: true, open: true }) }}

## Default Grid

{{ example({ group: "layout", example: "grid", html: true, open: true }) }}

## Responsive

Use responsive classes to adjust your layout across viewports. Here we start with two columns on the narrowest viewports, and then grow to three columns on medium viewports and above.

{{ example({ group: "layout", example: "responsive", html: true, open: true }) }}