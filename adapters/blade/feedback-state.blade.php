@props(['kind' => 'empty', 'title', 'description'])
@php $role = $kind === 'error' ? 'alert' : 'status'; @endphp
<section {{ $attributes->class(['state', 'state--'.$kind]) }} role="{{ $role }}">
    <div class="state__icon" aria-hidden="true">{{ $kind === 'error' ? '!' : '⌕' }}</div>
    <h3>{{ $title }}</h3>
    <p>{{ $description }}</p>
    @if(trim($slot) !== '')
        <div class="state-actions">{{ $slot }}</div>
    @endif
</section>
