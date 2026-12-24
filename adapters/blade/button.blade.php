@props(['variant' => 'primary', 'type' => 'button', 'disabled' => false])
@php
$classes = ['primary' => 'btn-primary', 'secondary' => 'btn-secondary',
            'ghost' => 'btn-ghost', 'danger' => 'btn-danger'];
abort_unless(isset($classes[$variant]), 422, 'Unsupported button variant');
@endphp
<button {{ $attributes->class(['btn', $classes[$variant]]) }}
        type="{{ $type }}" @disabled($disabled)>
    {{ $slot }}
</button>
