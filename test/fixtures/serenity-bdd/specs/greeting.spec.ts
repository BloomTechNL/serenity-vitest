import { Ensure, equals } from '@serenity-js/assertions';
import { actorCalled, Answerable, Interaction, Task } from '@serenity-js/core';
import { Name, Photo } from '@serenity-js/core/model';
import { describe, it } from 'vitest';

// A 1x1 transparent PNG
const pixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

const Greets = (name: Answerable<string>) =>
    Task.where(`#actor greets ${ name }`,
        Ensure.that(name, equals('World')),
    );

// Attaches a photo to the current step, the way the Photographer does
const TakesAPhoto = () =>
    Interaction.where('#actor takes a photo', actor => {
        actor.collect(Photo.fromBase64(pixel), new Name('a photo'));
    });

describe('Greeting', () => {
    it('greets the world', async () => {
        await actorCalled('Alice').attemptsTo(Greets('World'), TakesAPhoto());
    });

    it('refuses to greet the moon', async () => {
        await actorCalled('Alice').attemptsTo(Greets('Moon'));
    });
});
